"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { useNotification } from "../components/NotificationContext"

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const { showNotification } = useNotification()

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      showNotification("Logged in successfully")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {error && <p data-testid="error-message" style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-2 flex items-center">
          <label htmlFor="username" className="w-22 text-lg">Username</label>
          <input id="username" type="text" name="username" required className="border rounded mx-2 px-2 py-1 w-60" />
        </div>
        <div className="mb-4 flex items-center">
          <label htmlFor="password" className="w-22 text-lg">Password</label>
          <input id="password" type="password" name="password" required className="border rounded mx-2 px-2 py-1 w-60" />
        </div>
        <button 
          type="submit" 
          data-testid="login-button"
          className="text-white bg-blue-600 hover:bg-gray-500 px-3 py-1 rounded"
        >
          Login
        </button>
      </form>
    </div>
  )
}