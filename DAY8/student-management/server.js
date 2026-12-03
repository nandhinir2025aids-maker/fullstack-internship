
/*import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// Temporary array storage
let students = [
  { id: 1, name: "Arun", age: 20, department: "CSE" },
  { id: 2, name: "Priya", age: 21, department: "AI&DS" }
];

let nextId = 3;

// 1. POST - Add a new student
app.post("/students", (req, res) => {
  const { name, age, department } = req.body;

  if (!name || !age || !department) {
    return res.status(400).json({
      message: "Name, age and department are required"
    });
  }

  const newStudent = {
    id: nextId++,
    name,
    age,
    department
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });
});

// 2. GET - Get all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// 3. GET - Get student by ID
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  res.status(200).json(student);
});

// 4. PUT - Update student by ID
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const { name, age, department } = req.body;

  if (!name || !age || !department) {
    return res.status(400).json({
      message: "Name, age and department are required"
    });
  }

  student.name = name;
  student.age = age;
  student.department = department;

  res.status(200).json({
    message: "Student updated successfully",
    student
  });
});

// 5. DELETE - Delete student by ID
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const studentIndex = students.findIndex((s) => s.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const deletedStudent = students.splice(studentIndex, 1);

  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent[0]
  });
});

// Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});*/

