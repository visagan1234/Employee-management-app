const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());
let employees = [];


app.get("/employees", (req, res) => {
  res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {
  const employee = employees.find(e => e.id === req.params.id);
  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }
  res.status(200).json(employee);
});


app.post("/employees", (req, res) => {
  const { name, role, department, salary } = req.body;

  if (!name || !role || !department || !salary) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newEmployee = {
    id: Date.now().toString(),
    name,
    role,
    department,
    salary
  };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

app.put("/employees/:id", (req, res) => {
  const employee = employees.find(e => e.id === req.params.id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const { name, role, department, salary } = req.body;

  employee.name = name ?? employee.name;
  employee.role = role ?? employee.role;
  employee.department = department ?? employee.department;
  employee.salary = salary ?? employee.salary;

  res.status(200).json(employee);
});


app.delete("/employees/:id", (req, res) => {
  const index = employees.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const deleted = employees.splice(index, 1);
  res.status(200).json(deleted[0]);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
