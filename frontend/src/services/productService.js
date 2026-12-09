
const API_URL = "http://localhost:5000/api/products"

// Get all products from the backend
export const getProducts = async () => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }

  return await response.json()
}
