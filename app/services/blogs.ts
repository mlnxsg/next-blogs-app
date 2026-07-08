const blogs = [
  { id: 1, 
    title: "Understanding React Server Components", 
    author: "Dan Abramov", 
    url: "https://react.dev/blog/rsc", 
    likes: 342 
  },
  { id: 2, 
    title: "Next.js App Router Complete Guide", 
    author: "Lee Robinson", 
    url: "https://nextjs.org/blog/app-router", 
    likes: 218 
  },
  { id: 3, 
    title: "TypeScript Best Practices in 2025", 
    author: "Matt Pocock", 
    url: "https://totaltypescript.com/best-practices", 
    likes: 175 
  },
]

let nextId = 4

export const getBlogs = () => {
  return blogs
}

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({ id: nextId++, title, author, url, likes: 0 })
}

export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id)
}

export const incrementLikesByOne = (id: number) => {
  const blog = blogs.find((blog) => blog.id === id)
  if (blog) {
    blog.likes += 1
  }
}