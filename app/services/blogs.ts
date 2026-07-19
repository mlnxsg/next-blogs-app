import { eq, and } from 'drizzle-orm'

import { db } from '../../db'
import { blogs, readingLists } from '../../db/schema'
import { getCurrentUser } from './session'

export const getBlogs = async () => {
  return db.query.blogs.findMany()
}

export const addBlog = async (title: string, author: string, url: string) => {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Not logged in')
  }
  
  const [newBlog] = await db.insert(blogs).values({title, author, url, userId: user.id}).returning()
  const blogId = newBlog.id

  await db.insert(readingLists).values({userId: user.id, blogId})
}

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id)
  })
}

export const incrementLikesByOne = async (id: number) => {
  const blog = await getBlogById(id)
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, id))
  }
}

export const addToReadingList = async (id: number) => {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not logged in')

  await db.insert(readingLists).values({userId: user.id, blogId: id})
}

export const changeRead = async (bId: number, uId: number) => {
  await db
    .update(readingLists)
    .set({ read: true })
    .where(and(eq(readingLists.blogId, bId), eq(readingLists.userId, uId)))
}