
const express = require("express")
const { GoogleGenAI } = require("@google/genai")
const Product = require("../models/Product")

const router = express.Router()

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        message: "Please enter a message",
      })
    }

    if (message.length > 1000) {
      return res.status(400).json({
        message: "Your message is too long",
      })
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: "Gemini AI service is not configured",
      })
    }

    // Get available products from MongoDB
    const products = await Product.find({
      stock: { $gt: 0 },
    })
      .select("name description price category stock image")
      .limit(100)

    const productInfo = products.map((product) => ({
      id: product._id.toString(),
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
    }))

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    })

    const prompt = `
You are the friendly AI Beauty Assistant for Glow & Grace.

Help customers with beauty products and shopping.

Here is the actual product catalogue:
${JSON.stringify(productInfo)}

IMPORTANT RULES:
- Recommend products only from this catalogue.
- Never invent product IDs, names, prices, or stock.
- Only recommend products with available stock.
- Return at most 3 recommended products.
- Use the exact product IDs from the catalogue.
- If no product is suitable, return an empty recommendedProductIds array.
- Do not diagnose skin conditions or promise medical results.
- For medical skin concerns, recommend consulting a dermatologist.

Return ONLY valid JSON in this exact structure:
{
  "reply": "Your friendly response to the customer",
  "recommendedProductIds": ["actual_product_id"]
}

Customer message: ${message.trim()}
`

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        maxOutputTokens: 600,
        responseMimeType: "application/json",
      },
    })

    const result = JSON.parse(response.text)

    // Verify recommended IDs against actual MongoDB products
    const requestedIds = Array.isArray(result.recommendedProductIds)
      ? result.recommendedProductIds.slice(0, 3)
      : []

    const validIds = new Set(
      requestedIds.filter((id) => typeof id === "string")
    )

    const recommendedProducts = products
      .filter((product) => validIds.has(product._id.toString()))
      .map((product) => ({
        id: product._id.toString(),
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
        category: product.category,
      }))

    res.status(200).json({
      reply: result.reply || "How can I help you today?",
      recommendedProducts,
    })

  } catch (error) {
    console.error("GEMINI ERROR DETAILS:")
    console.error(error)

    res.status(500).json({
      message: "Sorry! Our Beauty Assistant is unavailable right now.",
    })
  }
})

module.exports = router
