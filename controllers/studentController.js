let students = [
  { id: 1, name: "Surendar", age: 22 },
  { id: 2, name: "Rahul", age: 21 }
];

// GET all
const getStudents = (req, res) => {
  res.json(students);
};

// POST
const createStudent = (req, res) => {
  const { name, age } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    age
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
};

// GET by ID
const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
};

// UPDATE student
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = name;
  student.age = age;

  res.json(student);
};

// DELETE student
const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);

  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(index, 1);

  res.json({ message: "Student deleted", deletedStudent });
};  

module.exports = {
  getStudents,
  createStudent,
  getStudentById,
  updateStudent,
  deleteStudent
};