
require("dotenv").config()

const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")

const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes")
const authRoutes = require("./routes/authRoutes")
const aiRoutes = require("./routes/aiRoutes")
const esewaRoutes = require("./routes/esewaRoutes")

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log("INCOMING REQUEST:", req.method, req.url)
  next()
})

// API Routes
app.use("/api/products", productRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/ai", aiRoutes)
app.use("/api/esewa", esewaRoutes)

// Connect to MongoDB
connectDB()

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Glow & Grace Backend!")
})

// Test route
app.get("/api/test", (req, res) => {
  res.json({
    message: "Glow & Grace API is working perfectly!"
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
