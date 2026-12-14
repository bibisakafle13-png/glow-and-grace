
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

// Get all products from the backend
export const getProducts = async () => {
  const response = await fetch(`${API_URL}/api/products`)

  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }

  return await response.json()
}
