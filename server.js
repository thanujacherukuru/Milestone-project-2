
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const students = [
    { id: 101, name: "Rahul", course: "Java" },
    { id: 102, name: "Priya", course: "Python" }
];

app.get("/", (req, res) => {
    res.send("Student API is Running!");
});

app.get("/api/v1/students", (req, res) => {
    res.status(200).json(students);
});

app.post("/api/v1/students", (req, res) => {
    const student = req.body;

    if (!student.id || !student.name || !student.course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        data: student
    });
});

app.listen(3000, () => {
    console.log("Student API running on port 3000");
});


