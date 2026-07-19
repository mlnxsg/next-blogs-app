import { eq } from 'drizzle-orm'

import { db } from '../../db'
import { users } from '../../db/schema'

export const getUsers = async () => {
  return db.query.users.findMany()
}

export const getUserWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    columns: {
      id: true,
      username: true,
      name: true,
    },
    with: {
      createdBlogs: {
        columns: {
          id: true,
          title: true,
          author: true,
          url: true,
        }
      }
    }
  })
}

export const getUserWithReadingLists = async (id: number) => {
  return db.query.users.findFirst({
    where: eq(users.id, id),
    columns: {
      id: true,
      username: true,
      name: true,
    },
    with: {
      readingLists: {
        columns: {
          blogId: true,
          read: true,
        },
        with: {
          blog: {
            columns:{
              title: true,
              url: true,
            }
          }
        }
      }
    }
  })
}