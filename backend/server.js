
const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./config/db")
const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes")
const authRoutes = require("./routes/authRoutes")
const aiRoutes = require("./routes/aiRoutes")

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
  console.log("INCOMING REQUEST:", req.method, req.url)
  next()
})
// Product Routes
app.use("/api/products", productRoutes)
//order Routes
app.use("/api/orders", orderRoutes)
//Authentication Routes
app.use("/api/auth", authRoutes)
//AI routes
app.use("/api/ai", aiRoutes)

// Connect to MongoDB
connectDB()

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Glow & Grace Backend!")
})

// Test API route
app.get("/api/test", (req, res) => {
  res.json({
    message: "Glow & Grace API is working perfectly!"
  })
})

app.get("/api/orders-check", (req, res) => {
  res.json({
    message: "Order routes are registered!"
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
