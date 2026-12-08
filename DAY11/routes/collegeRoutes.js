import express from "express";

const router = express.Router();
const colleges = [];
let nextCollegeId = 1;

router.get("/", (req, res) => {
    res.status(200).json(colleges);
});

router.post("/", (req, res) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({ error: "A college record is required" });
    }

    const college = { ...req.body, id: nextCollegeId++ };
    colleges.push(college);

    res.status(201).json(college);
});

router.put("/:id", (req, res) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({ error: "A college record is required" });
    }

    const collegeIndex = colleges.findIndex(
        (college) => String(college.id) === req.params.id
    );

    if (collegeIndex === -1) {
        return res.status(404).json({ error: "College not found" });
    }

    const updatedCollege = { ...req.body, id: colleges[collegeIndex].id };
    colleges[collegeIndex] = updatedCollege;

    res.status(200).json(updatedCollege);
});

router.delete("/:id", (req, res) => {
    const collegeIndex = colleges.findIndex(
        (college) => String(college.id) === req.params.id
    );

    if (collegeIndex === -1) {
        return res.status(404).json({ error: "College not found" });
    }

    colleges.splice(collegeIndex, 1);
    res.status(204).end();
});

export default router;