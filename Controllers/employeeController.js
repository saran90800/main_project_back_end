const asyncHandler = require("express-async-handler");
const Employee = require("../models/employeeModel");

// POST /api/employees
const addEmployee = asyncHandler(async (req, res) => {
  console.log("Received body:", req.body); // Debug log

  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400);
    throw new Error("Request body is missing. Please send JSON data.");
  }

  const { employ_id, employ_name, employ_age, employ_jobRole, employ_mobileNo, employ_email } = req.body;

  // Check for missing fields
  const missingFields = [];
  if (!employ_id) missingFields.push("employ_id");
  if (!employ_name) missingFields.push("employ_name");
  if (!employ_age) missingFields.push("employ_age");
  if (!employ_jobRole) missingFields.push("employ_jobRole");
  if (!employ_mobileNo) missingFields.push("employ_mobileNo");
  if (!employ_email) missingFields.push("employ_email");

  if (missingFields.length > 0) {
    res.status(400);
    throw new Error(`Missing required fields: ${missingFields.join(", ")}`);
  }

  const exists = await Employee.findOne({ employ_id });
  if (exists) {
    res.status(400);
    throw new Error("Employee ID already exists");
  }

  const employee = await Employee.create({
    employ_id,
    employ_name,
    employ_age,
    employ_jobRole,
    employ_mobileNo,
    employ_email
  });

  res.status(201).json(employee);
});

// GET /api/employees
const getEmployees = asyncHandler(async (_req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// PUT /api/employees/:id
const updateEmployee = asyncHandler(async (req, res) => {
  console.log("Update body:", req.body); // Debug log

  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400);
    throw new Error("No data provided for update.");
  }

  const employee = await Employee.findOneAndUpdate(
    { employ_id: req.params.id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!employee) {
    res.status(404);
    throw new Error("Employee not found");
  }

  res.json(employee);
});

// DELETE /api/employees/:id
const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findOneAndDelete({ employ_id: req.params.id });

  if (!employee) {
    res.status(404);
    throw new Error("Employee not found");
  }

  res.json({ message: "Employee deleted successfully" });
});

module.exports = { addEmployee, getEmployees, updateEmployee, deleteEmployee };
