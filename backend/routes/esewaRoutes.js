
const express = require("express")
const crypto = require("crypto")
const router = express.Router()

const Order = require("../models/Order")
const Product = require("../models/Product")
const protect = require("../middleware/authMiddleware")

const ESEWA_PAYMENT_URL =
  process.env.ESEWA_PAYMENT_URL ||
  "https://rc-epay.esewa.com.np/api/epay/main/v2/form"

const ESEWA_STATUS_URL =
  process.env.ESEWA_STATUS_URL ||
  "https://rc.esewa.com.np/api/epay/transaction/status/"

const FRONTEND_URL =
  (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "")

const BACKEND_URL =
  (process.env.BACKEND_URL || "http://localhost:5000").replace(/\/$/, "")

const PRODUCT_CODE = process.env.ESEWA_PRODUCT_CODE || "EPAYTEST"
const SECRET_KEY = process.env.ESEWA_SECRET_KEY

// Generate HMAC-SHA256 signature
const createSignature = (message) => {
  return crypto
    .createHmac("sha256", SECRET_KEY)
    .update(message)
    .digest("base64")
}

// Verify eSewa response signature
const verifySignature = (data) => {
  try {
    const expectedFields = [
      "transaction_code",
      "status",
      "total_amount",
      "transaction_uuid",
      "product_code",
      "signed_field_names",
    ]

    if (
      !data ||
      !data.signature ||
      data.signed_field_names !== expectedFields.join(",")
    ) {
      return false
    }

    const message = expectedFields
      .map((field) => `${field}=${data[field]}`)
      .join(",")

    const expectedSignature = createSignature(message)

    const received = Buffer.from(data.signature, "base64")
    const expected = Buffer.from(expectedSignature, "base64")

    return (
      received.length === expected.length &&
      crypto.timingSafeEqual(received, expected)
    )
  } catch {
    return false
  }
}

// Convert amount text to a number
const parseAmount = (value) => {
  return Number(String(value).replace(/,/g, ""))
}

// Redirect customer to payment result page
const paymentFailure = (reason) => {
  return `${FRONTEND_URL}/payment-failure?reason=${encodeURIComponent(reason)}`
}

// 1. Initiate eSewa payment
router.post("/initiate", protect, async (req, res) => {
  let session

  try {
    if (!SECRET_KEY) {
      return res.status(500).json({
        message: "eSewa secret key is not configured.",
      })
    }

    // Ensure callback URLs are configured
    new URL(BACKEND_URL)
    new URL(FRONTEND_URL)

    const { phone, address, items } = req.body

    if (!phone || !address) {
      return res.status(400).json({
        message: "Phone number and address are required.",
      })
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty.",
      })
    }

    // Combine duplicate products
    const quantities = new Map()

    for (const item of items) {
      const productId = String(item.productId || "")
      const quantity = Number(item.quantity)

      if (
        !/^[a-fA-F0-9]{24}$/.test(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity.",
        })
      }

      const newQuantity =
        (quantities.get(productId) || 0) + quantity

      if (!Number.isSafeInteger(newQuantity)) {
        return res.status(400).json({
          message: "Invalid product quantity.",
        })
      }

      quantities.set(productId, newQuantity)
    }

    session = await Order.startSession()
    session.startTransaction()

    const orderItems = []
    let totalAmount = 0

    // Reserve stock and use database prices
    for (const [productId, quantity] of quantities.entries()) {
      const product = await Product.findOneAndUpdate(
        {
          _id: productId,
          stock: { $gte: quantity },
        },
        {
          $inc: { stock: -quantity },
        },
        {
          returnDocument: "after",
          session,
        }
      )

      if (!product) {
        throw new Error(
          "A product is unavailable or does not have enough stock."
        )
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
      })

      totalAmount += product.price * quantity
    }

    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      throw new Error("Invalid order amount.")
    }

    const transactionUuid = crypto.randomUUID()

    const order = new Order({
      customerId: req.customer._id,
      customerName: req.customer.name,
      email: req.customer.email,
      phone,
      address,
      items: orderItems,
      totalAmount,
      paymentMethod: "eSewa",
      paymentStatus: "Pending",
      transactionUuid,
    })

    await order.save({ session })
    await session.commitTransaction()

    const amount = totalAmount.toFixed(2)

    const signedFieldNames =
      "total_amount,transaction_uuid,product_code"

    const signatureMessage =
      `total_amount=${amount},` +
      `transaction_uuid=${transactionUuid},` +
      `product_code=${PRODUCT_CODE}`

    const signature = createSignature(signatureMessage)

    return res.status(201).json({
      message: "Payment request created.",
      orderId: order._id,
      paymentUrl: ESEWA_PAYMENT_URL,
      paymentData: {
        amount,
        tax_amount: "0",
        total_amount: amount,
        transaction_uuid: transactionUuid,
        product_code: PRODUCT_CODE,
        product_service_charge: "0",
        product_delivery_charge: "0",
        success_url: `${BACKEND_URL}/api/esewa/success`,
        failure_url:
          `${BACKEND_URL}/api/esewa/failure` +
          `?transaction_uuid=${encodeURIComponent(transactionUuid)}`,
        signed_field_names: signedFieldNames,
        signature,
      },
    })
  } catch (error) {
    if (session && session.inTransaction()) {
      await session.abortTransaction()
    }

    console.error("eSewa initiation error:", error.message)

    return res.status(400).json({
      message: error.message || "Could not start eSewa payment.",
    })
  } finally {
    if (session) {
      await session.endSession()
    }
  }
})

// 2. Verify successful payment
router.get("/success", async (req, res) => {
  try {
    if (!SECRET_KEY) {
      return res.redirect(paymentFailure("configuration-error"))
    }

    const encodedData = req.query.data

    if (!encodedData) {
      return res.redirect(paymentFailure("missing-response"))
    }

    let decodedData

    try {
      decodedData = JSON.parse(
        Buffer.from(encodedData, "base64").toString("utf8")
      )
    } catch {
      return res.redirect(paymentFailure("invalid-response"))
    }

    if (!verifySignature(decodedData)) {
      return res.redirect(paymentFailure("invalid-signature"))
    }

    const {
      transaction_uuid: transactionUuid,
      total_amount: responseAmount,
      product_code: responseProductCode,
      transaction_code: transactionCode,
      status,
    } = decodedData

    const order = await Order.findOne({
      transactionUuid,
      paymentMethod: "eSewa",
    })

    if (!order) {
      return res.redirect(paymentFailure("order-not-found"))
    }

    if (
      responseProductCode !== PRODUCT_CODE ||
      parseAmount(responseAmount) !== Number(order.totalAmount)
    ) {
      return res.redirect(paymentFailure("amount-mismatch"))
    }

    if (status !== "COMPLETE") {
      return res.redirect(paymentFailure("payment-not-complete"))
    }

    // Independently verify transaction with eSewa
    const statusUrl = new URL(ESEWA_STATUS_URL)

    statusUrl.searchParams.set("product_code", PRODUCT_CODE)
    statusUrl.searchParams.set(
      "total_amount",
      order.totalAmount.toFixed(2)
    )
    statusUrl.searchParams.set(
      "transaction_uuid",
      transactionUuid
    )

    const statusResponse = await fetch(statusUrl)

    if (!statusResponse.ok) {
      throw new Error("Could not contact eSewa status service.")
    }

    const verification = await statusResponse.json()

    if (
      verification.status !== "COMPLETE" ||
      verification.product_code !== PRODUCT_CODE ||
      verification.transaction_uuid !== transactionUuid ||
      parseAmount(verification.total_amount) !== Number(order.totalAmount)
    ) {
      return res.redirect(paymentFailure("verification-failed"))
    }

    // Only change Pending to Paid once
    const updatedOrder = await Order.findOneAndUpdate(
      {
        _id: order._id,
        paymentStatus: "Pending",
      },
      {
        $set: {
          paymentStatus: "Paid",
          transactionCode: transactionCode || "",
          paymentReference: verification.ref_id || "",
        },
      },
      {
        returnDocument: "after",
      }
    )

    // A repeated callback is okay if the order is already paid
    if (!updatedOrder) {
      const existingOrder = await Order.findById(order._id)

      if (!existingOrder || existingOrder.paymentStatus !== "Paid") {
        return res.redirect(paymentFailure("order-update-failed"))
      }
    }

    return res.redirect(
      `${FRONTEND_URL}/payment-success?orderId=${order._id}`
    )
  } catch (error) {
    console.error("eSewa verification error:", error.message)

    return res.redirect(paymentFailure("verification-error"))
  }
})

// 3. Handle failed or pending payment redirect
router.get("/failure", async (req, res) => {
  try {
    const transactionUuid = req.query.transaction_uuid

    if (transactionUuid) {
      const order = await Order.findOne({
        transactionUuid,
        paymentMethod: "eSewa",
      })

      if (order) {
        console.log(
          "eSewa payment returned to failure URL:",
          transactionUuid,
          "Current status:",
          order.paymentStatus
        )
      }
    }

    // Do not release stock here.
    // eSewa failure_url can also mean the transaction is pending.
    // Payment status must be checked before releasing reserved stock.

    return res.redirect(paymentFailure("cancelled-or-pending"))
  } catch (error) {
    console.error("eSewa failure handler error:", error.message)

    return res.redirect(paymentFailure("payment-error"))
  }
})

module.exports = router
