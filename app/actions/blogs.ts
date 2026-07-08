"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, incrementLikesByOne } from "../services/blogs"

export const createBlog = async (formData: FormData) => {
  const title = formData.get("title") as string
  const author = formData.get("author") as string
  const url = formData.get("url") as string
  await addBlog(title, author, url)
  revalidatePath("/blogs")
  redirect("/blogs")
}

export const likesIncrement = async (formData: FormData) => {
  const id = Number(formData.get('id'))
  await incrementLikesByOne(id)
  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}

export const filterByTitle = async (formData: FormData) => {
  const filter = formData.get('filter') as string
  redirect(`/blogs?filter=${filter}`)
}