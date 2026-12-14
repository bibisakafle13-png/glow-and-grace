
const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },
    customerId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Customer",
  default: null,
},

    email: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        name: {
          type: String,
          required: true,
        },

        price: {
          type: Number,
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
        },

        image: {
          type: String,
        },
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
  type: String,
  enum: ["Cash on Delivery", "eSewa"],
  default: "Cash on Delivery",
},

paymentStatus: {
  type: String,
  enum: ["Pending", "Paid", "Failed", "Not Required"],
  default: "Not Required",
},

transactionUuid: {
  type: String,
  unique: true,
  sparse: true,
},

transactionCode: {
  type: String,
  default: "",
},

paymentReference: {
  type: String,
  default: "",
},

    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },
  },
  { timestamps: true }
)

const Order = mongoose.model("Order", orderSchema)

module.exports = Order
