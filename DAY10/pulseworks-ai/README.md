# PulseWorks AI – Secure Enterprise Workspace

A complete full-stack MERN (MongoDB, Express.js, React.js, Node.js) team collaboration and task management platform featuring JWT HttpOnly cookie authentication, Role-Based Access Control (Admin & Member), Cloudinary file attachments, AI-powered task summarization & document Q&A, real-time Socket.IO chat/notifications/activity feed, analytics charts, and Winston audit logging.

---

## Features

- **Authentication & Security:** User registration, login, logout, `bcrypt` password hashing, JWT stored in `HttpOnly` cookies, Helmet HTTP security headers, restricted CORS, Express rate limiting, Zod input validation, centralized error handling, and Winston audit logging.
- **Role-Based Access Control (RBAC):** Strict backend enforcement for `ADMIN` and `MEMBER` roles, including ownership checks and immediate API/Socket.IO revocation for deactivated users.
- **Tasks Dashboard & Full CRUD:** Live statistics (Total, Pending, In Progress, Completed), status filters, title search, priority/due-date sorting, create/edit/delete tasks, and task assignment.
- **Cloud File Uploads:** Multer + Cloudinary integration supporting PNG, JPG, JPEG, and PDF files up to 5 MB, saving HTTPS URLs in MongoDB and extracting text from PDF attachments.
- **AI Task Summarization & Document Q&A:** Configurable Gemini or OpenAI integration (`POST /api/ai/summarize` and `POST /api/ai/ask`) with rate limiting and backend-only API keys.
- **Real-Time Collaboration (Socket.IO):** JWT-authenticated Socket.IO connections for online/offline user presence, private direct messaging with MongoDB history, live task assignment/update notifications, and a real-time workspace activity feed.
- **Analytics, User Management, Profile & Settings:** Responsive Recharts visualizations, Admin user management (role & active status controls + assigned task inspection), user profile view, password change, and notification preferences.

---

## Technology Stack

- **Frontend:** React 18, Vite, React Router DOM, Axios, Tailwind CSS v4, React Hook Form, Zod, Lucide React, Recharts, Socket.IO Client
- **Backend:** Node.js (ES Modules), Express.js, Mongoose, MongoDB Atlas, `bcrypt`, `jsonwebtoken`, `cookie-parser`, Socket.IO, Multer, Cloudinary, `pdf-parse`, Winston, Helmet, CORS, Express Rate Limit, Zod

---

## Folder Structure

```text
pulseworks-ai/
├── backend/
│   ├── logs/
│   ├── src/
│   │   ├── config/          # MongoDB Atlas & Cloudinary configuration
│   │   ├── controllers/     # Route business logic (auth, tasks, users, ai, chat, notifications, activities)
│   │   ├── middleware/      # JWT protect, authorizeRoles RBAC, Zod validate, Multer upload, error handler
│   │   ├── models/          # Mongoose schemas (User, Task, Notification, Message, ActivityLog)
│   │   ├── routes/          # Express route definitions + rate limiters
│   │   ├── sockets/         # JWT-authenticated Socket.IO real-time messaging & presence
│   │   ├── utils/           # JWT cookies, Winston logger, AI service, PDF extractor, event helpers
│   │   ├── app.js           # Express app & security middleware
│   │   └── server.js        # HTTP + Socket.IO entrypoint
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # ProtectedRoute, PublicOnlyRoute, SystemBanner, TaskBadges, ConfirmModal
│   │   ├── context/         # AuthContext, SocketContext
│   │   ├── hooks/           # useAuth, useSocket
│   │   ├── layouts/         # WorkspaceLayout (top nav, sidebar, notifications dropdown, toast)
│   │   ├── pages/           # Login, Register, Dashboard, TaskList, TaskForm, TaskDetails, Analytics, AdminUsers, Profile, Notifications, Chat, Settings
│   │   ├── services/        # Axios API modules
│   │   ├── utils/           # Date/file/initials formatters
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Setup Instructions

### 1. Backend Setup

```powershell
cd C:\Users\DELL\OneDrive\Desktop\DAY10\pulseworks-ai\backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` with your real credentials (never commit `.env`):

#### MongoDB Atlas Configuration
1. Create a free cluster in MongoDB Atlas and add a database user.
2. Under **Network Access**, allow your current IP address (or `0.0.0.0/0` for development).
3. Copy the connection string into `MONGODB_URI` in `backend/.env`.

#### Cloudinary Configuration (for Task Attachments)
1. Sign up at [Cloudinary](https://cloudinary.com/) and open your Dashboard.
2. Copy **Cloud Name**, **API Key**, and **API Secret** into:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

#### AI Configuration (Gemini or OpenAI)
Set `AI_PROVIDER=gemini` (or `openai`) in `backend/.env`, and add the corresponding key:
- For Gemini: `GEMINI_API_KEY` (from Google AI Studio) and `GEMINI_MODEL=gemini-2.0-flash`
- For OpenAI: `OPENAI_API_KEY` and `OPENAI_MODEL=gpt-4o-mini`

### 2. Frontend Setup

```powershell
cd C:\Users\DELL\OneDrive\Desktop\DAY10\pulseworks-ai\frontend
npm install
Copy-Item .env.example .env
```

---

## Environment Variable Examples

### `backend/.env.example`
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/pulseworks_ai?retryWrites=true&w=majority&appName=PulseWorks
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
AI_PROVIDER=gemini
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.0-flash
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini
```

### `frontend/.env.example`
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## Running the Complete Application

Open **two separate PowerShell terminals**:

**Terminal 1 – Backend (Express + Socket.IO on port 5000):**
```powershell
cd C:\Users\DELL\OneDrive\Desktop\DAY10\pulseworks-ai\backend
npm run dev
```

**Terminal 2 – Frontend (Vite + React on port 5173):**
```powershell
cd C:\Users\DELL\OneDrive\Desktop\DAY10\pulseworks-ai\frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Admin vs. Member Permissions

- **ADMIN:**
  - Views all workspace tasks, workspace-wide dashboard statistics, analytics, and activity feed.
  - Creates, updates, assigns/reassigns, and deletes any task.
  - Accesses `/admin` User Management to view all registered users, inspect assigned tasks, change roles (`ADMIN` / `MEMBER`), and activate/deactivate accounts.
- **MEMBER:**
  - Views only tasks they created or were assigned (`createdBy` or `assignedTo`), along with scoped statistics and activity.
  - Creates self-assigned tasks, updates tasks within their scope, uploads/removes attachments on authorized tasks, uses AI summarization/Q&A on authorized tasks, chats with teammates, and manages their own profile/settings.
  - Blocked at the backend (`403 Forbidden`) from deleting tasks, assigning tasks to other members, or accessing Admin user management APIs.

*(Note: When registering on an empty database, the very first account is initialized as `ADMIN` so you can immediately manage the workspace; all subsequent public registrations default to `MEMBER`.)*

---

## API Endpoint Documentation

### Health
- `GET /api/health` – Server & MongoDB Atlas live ping status

### Authentication (`/api/auth`)
- `POST /api/auth/register` – Register user, hash password with `bcrypt`, set `HttpOnly` JWT cookie
- `POST /api/auth/login` – Verify credentials, set `HttpOnly` JWT cookie
- `POST /api/auth/logout` – Clear auth cookie
- `GET /api/auth/me` – Get authenticated user profile *(Protected)*

### Tasks & Attachments (`/api/tasks`)
- `GET /api/tasks/stats` – Dashboard & analytics statistics *(Protected, RBAC scoped)*
- `GET /api/tasks` – List tasks with `?search=`, `?status=`, `?priority=`, `?sortBy=`, `?sortOrder=` *(Protected, RBAC scoped)*
- `POST /api/tasks` – Create task *(Protected)*
- `GET /api/tasks/:id` – Get single task *(Protected, ownership/Admin check)*
- `PUT /api/tasks/:id` – Update task *(Protected, ownership/Admin check)*
- `DELETE /api/tasks/:id` – Delete task *(Admin only)*
- `POST /api/tasks/:id/attachments` – Upload PNG/JPG/JPEG/PDF ≤ 5 MB to Cloudinary *(Protected, ownership/Admin check)*
- `GET /api/tasks/:id/attachments/:attachmentId` – Authorized attachment metadata check *(Protected)*
- `DELETE /api/tasks/:id/attachments/:attachmentId` – Remove attachment from Cloudinary & MongoDB *(Protected)*

### Users & Profile (`/api/users`)
- `GET /api/users/directory` – Active users list for chat/assignment *(Protected)*
- `PUT /api/users/profile` – Update own profile & notification preferences *(Protected)*
- `PUT /api/users/change-password` – Change own password *(Protected)*
- `GET /api/users` – List all users with search & task counts *(Admin only)*
- `GET /api/users/:id` – Get user details & assigned tasks *(Admin or self)*
- `PATCH /api/users/:id/role` – Update user role *(Admin only)*
- `PATCH /api/users/:id/status` – Activate/deactivate user & disconnect sockets *(Admin only)*

### AI (`/api/ai`)
- `GET /api/ai/status` – Safe configuration flags *(Protected)*
- `POST /api/ai/summarize` – Generate concise task summary *(Protected, rate-limited)*
- `POST /api/ai/ask` – Answer questions grounded in task details & extracted PDF attachment text *(Protected, rate-limited)*

### Notifications, Activity & Chat
- `GET /api/notifications` – List user notifications *(Protected)*
- `PATCH /api/notifications/:id/read` – Mark notification read *(Protected)*
- `PATCH /api/notifications/read-all` – Mark all notifications read *(Protected)*
- `GET /api/activities` – Workspace/authorized activity feed *(Protected)*
- `GET /api/chat/conversations` – Teammates, online presence, unread counts *(Protected)*
- `GET /api/chat/messages/:userId` – Private message history *(Protected)*
- `POST /api/chat/messages/:userId` – Send private message *(Protected)*

### Socket.IO Events
- Connection authenticated via `token` HttpOnly cookie
- `onlineUsers`, `sendMessage`, `receiveMessage`, `taskAssigned`, `taskUpdated`, `newNotification`, `activityCreated`

---

## Testing Instructions

1. **Automated Build Check (Frontend):**
   ```powershell
   cd C:\Users\DELL\OneDrive\Desktop\DAY10\pulseworks-ai\frontend
   npm run build
   ```
2. **Manual End-to-End Walkthrough:**
   - Register an Admin (first user) and a second Member account (in an incognito window).
   - As Admin, create a task in `/tasks/new`, assign it to the Member, and verify the Member receives a live Socket.IO toast + notification bell badge.
   - Test search, status filter pills, priority/due-date sorting in `/dashboard` and `/tasks`.
   - Open `/tasks/:id` to upload PNG/JPG/PDF attachments (with Cloudinary keys set), test **Summarise** and **Ask your documents** (with Gemini/OpenAI key set).
   - Open `/chat` across both windows to verify instant private messaging and online/offline indicators.
   - Open `/analytics` to inspect priority/status charts and user statistics.
   - Open `/admin` as Admin to change a Member's role or deactivate/reactivate an account, and confirm `/admin` is inaccessible to Members.

---

## Final Submission Checklist

- [x] Frontend source code (`frontend/`)
- [x] Backend source code (`backend/`)
- [x] MongoDB Atlas integration (`backend/src/config/db.js`)
- [x] Working registration, login, logout, and protected routes
- [x] Role-based access control (`ADMIN` & `MEMBER` backend middleware + ownership checks)
- [x] Task CRUD, search, filter, sort, and task assignments
- [x] Dashboard statistics & Analytics charts
- [x] Cloud file upload (Multer + Cloudinary, ≤ 5 MB, PNG/JPG/JPEG/PDF)
- [x] AI task summarization & document Q&A (Gemini / OpenAI configurable)
- [x] Real-time Socket.IO chat, notifications, online presence, and activity feed
- [x] Security headers (`helmet`), CORS, rate limiting, Zod validation, and Winston logging
- [x] `.env` excluded in `.gitignore` and `.env.example` files provided
- [x] Complete `README.md` with setup, API docs, and testing instructions
- [ ] Add Cloudinary & Gemini/OpenAI keys in `backend/.env` if you want to demo live cloud uploads & AI summaries
- [ ] Capture application screenshots and push repository to GitHub
