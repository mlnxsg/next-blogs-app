"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { auth } from '@/auth'

import { eq } from 'drizzle-orm'
import { db } from "../../db"
import { users } from "../../db/schema"

export const registerUser = async (
  prevState: {
    errors: Record<string, string>,
    values: {username: string, password: string}
  },
  formData: FormData
) => {
  const username = (formData.get("username") as string)?.trim()
  const name = (formData.get("name") as string)?.trim()
  const password = formData.get("password") as string
  const passwordConfirm = formData.get("passwordConfirm") as string

  const errors: Record<string, string> = {}
  if (!username || username.length < 4) errors.username = 'Username must be at least 4 characters long'
  if (!password || password.length < 4) errors.password = 'Password must be at least 4 characters long'
  if (!passwordConfirm || passwordConfirm !== password) errors.confirm = 'PasswordConfirm must be the same as password'
  if (Object.keys(errors).length > 0) {
    return { errors, values: { username, name, password, passwordConfirm } }
  }

  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ username, name, passwordHash })

  redirect("/login")
}

export const generateToken = async () => {
  const session = await auth()
  if (!session) redirect('/login')
  
  const username = session.user?.email
  const token = crypto.randomUUID()

  await db.update(users).set({ token }).where(eq(users.username, username!))
}