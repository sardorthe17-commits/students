const express = require("express");
const {
  createClass,
  getAllClasses,
  deleteClass,
  getClassWithStudents,
} = require("./controllers/classes.controller");
const { getAllStudents, createStudent, deleteStudent } = require("./controllers/students.controller");

const app = express();

app.use(express.json());

// CLASS ROUTES
app.get("/classes", getAllClasses);
app.post("/classes", createClass);
app.delete("/classes/:id", deleteClass);
//----------------

app.get("/class-with-students/:id", getClassWithStudents);

// STUDENT ROUTES
app.get("/students", getAllStudents);
app.post("/students", createStudent);
app.delete("/students/:id", deleteStudent)

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`listening on ${PORT}`);
});
