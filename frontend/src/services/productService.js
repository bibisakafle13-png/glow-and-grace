
const API_URL = "https://glow-and-grace-api.onrender.com/api/products"

// Get all products from the backend
export const getProducts = async () => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }

  return await response.json()
}
