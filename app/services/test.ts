import bcrypt from 'bcryptjs'

import { db } from '../../db'
import { users, blogs, readingLists } from '../../db/schema'

export const deleteAll = async () => {
  await db.delete(readingLists)
  await db.delete(blogs)
  await db.delete(users)
}

export const addTestUser = async (username: string, name: string, password: string) => {
  const passwordHash = await bcrypt.hash(password, 10)
  await db.insert(users).values({ username, name, passwordHash })
}