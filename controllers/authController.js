const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existedUser = await User.findOne({ email });
    if (existedUser) {
      return res.status(400).json({ message: "User Already Registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(200).json({ message: "Registration Success" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWTSECRETE,
      { expiresIn: process.env.EXPIRES_IN }
    );

    res.status(200).json({ message: "Login Success", token });
  } catch (err) {
    res.status(500).json({ message: "server side error" });
  }
};

exports.forgotPassword = async (req, res) => {
  res.json({ message: "Forgot password works" });
};

exports.resetPassword = async (req, res) => {
  res.json({ message: "Reset password works" });
};