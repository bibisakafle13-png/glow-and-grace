
const express = require("express")
const router = express.Router()

const Order = require("../models/Order")
const Product = require("../models/Product")
const protect = require("../middleware/authMiddleware")

// Create a new order and reduce product stock
router.post("/", protect, async (req, res) => {
  let session

  try {
    session = await Order.startSession()
    session.startTransaction()

    const {
      phone,
      address,
      items,
      paymentMethod,
    } = req.body

    if (!items || items.length === 0) {
      throw new Error("Your cart is empty")
    }

    for (const item of items) {
      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: item.productId,
          stock: { $gte: item.quantity },
        },
        {
          $inc: { stock: -item.quantity },
        },
        {
          new: true,
          session,
        }
      )

      if (!updatedProduct) {
        throw new Error(
          `Not enough stock available for ${item.name}`
        )
      }
    }

    const order = new Order({
      customerId: req.customer._id,
      customerName: req.customer.name,
      email: req.customer.email,
      phone,
      address,
      items,
      totalAmount: items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      paymentMethod,
    })

    const savedOrder = await order.save({ session })

    await session.commitTransaction()

    res.status(201).json({
      message: "Order placed successfully!",
      order: savedOrder,
    })

  } catch (error) {
    if (session && session.inTransaction()) {
      await session.abortTransaction()
    }

    res.status(400).json({
      message: error.message || "Failed to place order",
    })

  } finally {
    if (session) {
      await session.endSession()
    }
  }
})

// Get all orders (Admin use for now)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })

    res.status(200).json(orders)
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    })
  }
})

// Get logged-in customer's orders
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({
      customerId: req.customer._id,
    }).sort({ createdAt: -1 })

    res.status(200).json(orders)
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your orders",
    })
  }
})

// Update order status
router.put("/:id", async (req, res) => {
  try {
    const { orderStatus } = req.body

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ]

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status",
      })
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true }
    )

    if (!updatedOrder) {
      return res.status(404).json({
        message: "Order not found",
      })
    }

    res.status(200).json({
      message: "Order status updated successfully!",
      order: updatedOrder,
    })
  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status",
      error: error.message,
    })
  }
})

module.exports = router
