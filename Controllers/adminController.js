const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const ADMIN_EMAIL = "saran123@gmail.com";
const ADMIN_PASSWORD = "saran123";

const generateToken = (email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

const loginAdmin = asyncHandler(async (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: "Request body is empty" });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please provide email and password" });
  }

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = generateToken(email);
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });
  } else {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

module.exports = { loginAdmin };
