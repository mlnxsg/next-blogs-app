import { notFound } from 'next/navigation'
import { getBlogById } from '../../services/blogs'
import { likesIncrement, saveToReadingList } from '../../actions/blogs'

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  return (
    <div className="max-w-2xl mx-auto p-6 shadow rounded mt-10">
      <h2 data-testid="blog-title" className="text-xl font-bold mb-2">{blog.title}</h2> 
      <div data-testid="blog-author" className="text-gray-600 mb-4">by {blog.author}</div>
      <div data-testid="blog-detail" className="flex items-center gap-4 mb-8">
        Likes: {blog.likes}
        <form action={likesIncrement}>
          <input type='hidden' name='id' value={blog.id} />
          <button 
            type='submit' 
            className="text-white bg-blue-600 hover:bg-gray-500 px-2 py-1 rounded"
          >
            like
          </button>
        </form>
        <form action={saveToReadingList}>
          <input type='hidden' name='id' value={blog.id} />
          <button 
            type='submit'
            data-testid="add-to-reading-list-button"
            className='text-white bg-green-600 hover:bg-gray-600 px-2 py-1 rounded'
          >
            add to reading list
          </button>
        </form>
      </div>
      <a href={blog.url} className="text-blue-600 hover:underline">{blog.url}</a>
    </div>
  )
}

export default BlogPage