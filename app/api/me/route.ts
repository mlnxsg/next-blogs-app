import { NextResponse, NextRequest } from "next/server"
import { getUsers, getUserWithBlogs } from "../../services/users"

export const GET = async (req: NextRequest) => {
  const authHeader = req.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer')) {
    return NextResponse.json(
      { error: "Not valid token" },
      { status: 401 },
    )
  }

  const token = authHeader.replace('Bearer ', '')
  const users = await getUsers()
  const user = users.find(u => u.token === token)
  if (!user) {
    return NextResponse.json(
      { error: "Wrong token"},
      { status: 401 },
    )
  }

  return NextResponse.json(await getUserWithBlogs(user.username))
}