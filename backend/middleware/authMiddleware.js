
const jwt = require("jsonwebtoken")
const Customer = require("../models/Customer")

const protect = async (req, res, next) => {
  try {
    let token

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1]
    }

    if (!token) {
      return res.status(401).json({
        message: "Not authorized. Please log in.",
      })
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    const customer = await Customer.findById(decoded.id).select(
      "-password"
    )

    if (!customer) {
      return res.status(401).json({
        message: "Customer account not found",
      })
    }

    req.customer = customer

    next()
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired login token",
    })
  }
}

module.exports = protect
