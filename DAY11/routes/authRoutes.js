import express from "express";
import {
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

const router = express.Router();
const users = new Map();
const sessions = new Map();
let nextUserId = 1;
const sessionLifetimeMs = 60 * 60 * 1000;

const publicUser = ({ id, name, email }) => ({ id, name, email });

const activeSessionCount = () => {
  const now = Date.now();
  let count = 0;

  for (const [token, session] of sessions) {
    if (session.expiresAt <= now) {
      sessions.delete(token);
    } else {
      count += 1;
    }
  }

  return count;
};

const requireAuth = (req, res, next) => {
  const authorization = req.get("authorization") || "";
  const match = authorization.match(/^Bearer\s+(\S+)$/i);
  const token = match && match[1];
  const session = token && sessions.get(token);

  if (!session || session.expiresAt <= Date.now()) {
    if (token) {
      sessions.delete(token);
    }
    return res.status(401).json({ error: "Unauthorized" });
  }

  const user = users.get(session.email);
  if (!user) {
    sessions.delete(token);
    return res.status(401).json({ error: "Unauthorized" });
  }

  req.user = user;
  next();
};

router.post("/auth/register", (req, res) => {
  const { name, email, password } = req.body || {};
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (
    typeof name !== "string" ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
    typeof password !== "string" ||
    password.length < 8
  ) {
    return res.status(400).json({
      error: "Name, a valid email, and a password of at least 8 characters are required",
    });
  }

  if (users.has(normalizedEmail)) {
    return res.status(409).json({ error: "An account with this email already exists" });
  }

  const salt = randomBytes(16);
  const user = {
    id: nextUserId++,
    name: name.trim(),
    email: normalizedEmail,
    passwordSalt: salt.toString("hex"),
    passwordHash: scryptSync(password, salt, 64).toString("hex"),
  };
  users.set(normalizedEmail, user);

  return res.status(201).json({
    message: "Registration successful",
    user: publicUser(user),
  });
});

router.post("/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!normalizedEmail || typeof password !== "string" || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = users.get(normalizedEmail);
  const suppliedHash = user
    ? scryptSync(password, Buffer.from(user.passwordSalt, "hex"), 64)
    : scryptSync(password, Buffer.alloc(16), 64);
  const passwordMatches =
    user &&
    timingSafeEqual(suppliedHash, Buffer.from(user.passwordHash, "hex"));

  if (!passwordMatches) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = randomBytes(32).toString("hex");
  sessions.set(token, {
    email: user.email,
    expiresAt: Date.now() + sessionLifetimeMs,
  });

  return res.status(200).json({
    message: "Login successful",
    token,
    user: publicUser(user),
  });
});

router.get("/dashboard", requireAuth, (req, res) => {
  return res.status(200).json({
    user: publicUser(req.user),
    summary: { registeredUsers: users.size },
  });
});

router.get("/analytics", requireAuth, (req, res) => {
  return res.status(200).json({
    metrics: {
      registeredUsers: users.size,
      activeSessions: activeSessionCount(),
    },
  });
});

export default router;