const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  employ_id: { type: String, required: true, unique: true },
  employ_name: { type: String, required: true },
  employ_age: { type: Number, required: true },
  employ_jobRole: { type: String, required: true },
  employ_mobileNo: { type: String, required: true },
  employ_email: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
