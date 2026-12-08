
import express from "express";
import collegeRoutes from "./routes/collegeRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/colleges", collegeRoutes);
app.use("/api", authRoutes);

let students = [
    { id: 1, name: "Nandhini" },
    { id: 2, name: "Priya" }
];

// GET all students
app.get("/api/students", (req, res) => {
    res.status(200).json(students);
});

// POST new student
app.post("/api/students", (req, res) => {

    const { id, name } = req.body;

    if (!id || !name) {
        return res.status(400).json({
            message: "ID and name are required"
        });
    }

    const newStudent = { id, name };

    students.push(newStudent);

    res.status(201).json(newStudent);
});

export default app;
