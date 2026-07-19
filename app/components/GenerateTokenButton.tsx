"use client"

import { generateToken } from "../actions/users"

const GenerateTokenButton = () => {
  const handleClick = async () => {
    await generateToken()
    window.location.reload()
  }

  return (
    <button
      data-testid="generate-token-button"
      onClick={handleClick}
      className="text-white bg-blue-600 hover:bg-gray-500 px-3 py-2 rounded mb-4"
    >
      Generate New Token
    </button>
  )
}

export default GenerateTokenButton