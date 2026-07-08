import Link from 'next/link'
import { getBlogs } from '../services/blogs'
import { filterByTitle } from '../actions/blogs'

const Blogs = async ({ searchParams, }: { searchParams: Promise<{ filter?: string }> }) => {
  const { filter = '' } = await searchParams
  const allblogs = await getBlogs()
  const blogs = allblogs.filter((blog) => blog.title.toLowerCase().includes(filter.toLowerCase()))
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  
  return (
    <div>
      <h2>Blogs</h2>
      <form action={filterByTitle}>
        <input type='text' name='filter' defaultValue={filter} placeholder="Search by title..." />
        <button type='submit'>search</button>
      </form>
      <ul>
        {sortedBlogs.map(blog => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> {blog.author} <strong>{blog.likes}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs