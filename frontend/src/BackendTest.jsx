
import { useEffect, useState } from "react"

function BackendTest() {
  const [message, setMessage] = useState("Connecting to backend...")

  useEffect(() => {
    fetch("http://https://glow-and-grace-api.onrender.com/api/test")
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message)
      })
      .catch((error) => {
        console.error("Backend connection error:", error)
        setMessage("Could not connect to backend.")
      })
  }, [])

  return (
    <div className="p-4 text-center">
      <h2 className="text-xl font-bold text-green-600">
        Backend Connection Test
      </h2>

      <p className="mt-2">{message}</p>
    </div>
  )
}

export default BackendTest
