import { NextResponse, NextRequest } from "next/server"
import { addTestUser } from '../../../services/test'

export const POST = async (req: NextRequest) => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }

  const { username, name, password } = await req.json()
  await addTestUser(username, name, password)

  return NextResponse.json(
    { message: "A test user has been added" },
    { status: 201 }
  )
}