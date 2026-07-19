import { NextResponse } from "next/server"
import { deleteAll } from '../../../services/test'

export const DELETE = async () => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }

  await deleteAll()

  return NextResponse.json(
    { message: "All data deleted" },
    { status: 200 }
  )
}
