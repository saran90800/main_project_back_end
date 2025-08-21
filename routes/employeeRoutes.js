// Routes/employeeRoutes.js
const express = require('express');
const router = express.Router();
const {
  addEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee
} = require('../Controllers/employeeController');

// Create
router.post('/', addEmployee);

// Read all
router.get('/', getEmployees);

// Update by employ_id
router.put('/:id', updateEmployee);

// Delete by employ_id
router.delete('/:id', deleteEmployee);

module.exports = router;
