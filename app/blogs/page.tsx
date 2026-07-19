import Link from 'next/link'
import { getBlogs } from '../services/blogs'
import { filterByTitle } from '../actions/blogs'

const Blogs = async ({ searchParams, }: { searchParams: Promise<{ filter?: string }> }) => {
  const { filter = '' } = await searchParams
  const allblogs = await getBlogs()
  const blogs = allblogs.filter((blog) => blog.title.toLowerCase().includes(filter.toLowerCase()))
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <form action={filterByTitle} className="mb-4">
        <input 
          type='text' data-testid="filter-input" name='filter' defaultValue={filter} placeholder="Search by title..."
          className="border rounded p-1" 
        />
        <button
          type='submit'
          data-testid="search-button"
          className="text-white bg-blue-600 hover:bg-gray-500 px-3 py-1 mx-2 rounded"
        >
          search
        </button>
      </form>
      <ul data-testid="blogs-list" className="space-y-2">
        {sortedBlogs.map(blog => (
          <li key={blog.id} className="border rounded p-3 hover:bg-gray-300">
            <Link 
              href={`/blogs/${blog.id}`} 
              className="text-blue-600 hover:underline"
            >
              {blog.title}
            </Link> 
            <p><em>Author: {blog.author}</em></p>
            <strong className="text-amber-600">{blog.likes} likes</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs