import { notFound } from 'next/navigation'
import { getBlogById } from '../../services/blogs'
import { likesIncrement } from '../../actions/blogs'

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  return (
    <div>
      <h2 ><a href={blog.url}>{blog.title}</a></h2> 
      <div>Author: {blog.author}</div>
      <div>Likes: {blog.likes}</div>
      <form action={likesIncrement}>
        <input type='hidden' name='id' value={blog.id} />
        <button type='submit'>like</button>
      </form>
    </div>
  )
}

export default BlogPage