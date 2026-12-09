
const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const Customer = require("../models/Customer")
const protect = require("../middleware/authMiddleware")

const router = express.Router()

// Customer Registration
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill in all fields",
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      })
    }

    const existingCustomer = await Customer.findOne({
      email: email.toLowerCase().trim(),
    })

    if (existingCustomer) {
      return res.status(400).json({
        message: "An account with this email already exists",
      })
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10)

    const customer = await Customer.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    })

    // Create login token
    const token = jwt.sign(
      { id: customer._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.status(201).json({
      message: "Registration successful!",
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
      },
    })
  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
    })
  }
})

// Customer Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter your email and password",
      })
    }

    const customer = await Customer.findOne({
      email: email.toLowerCase().trim(),
    })

    if (!customer) {
      return res.status(401).json({
        message: "Invalid email or password",
      })
    }

    // Compare entered password with saved password
    const passwordMatch = await bcrypt.compare(
      password,
      customer.password
    )

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      })
    }

    const token = jwt.sign(
      { id: customer._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.status(200).json({
      message: "Login successful!",
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
      },
    })
  } catch (error) {
    res.status(500).json({
      message: "Login failed",
    })
  }
})


// Update logged-in customer's profile
router.put("/profile", protect, async (req, res) => {
  try {
    const { name } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Name is required",
      })
    }

    const customer = await Customer.findByIdAndUpdate(
      req.customer._id,
      { name: name.trim() },
      { new: true, runValidators: true }
    ).select("-password")

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      })
    }

    res.status(200).json({
      message: "Profile updated successfully!",
      customer,
    })
  } catch (error) {
    res.status(500).json({
      message: "Failed to update profile",
    })
  }
})


module.exports = router
