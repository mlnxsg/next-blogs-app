'use client'
 
import { useActionState, useEffect } from 'react'
import { useRouter } from "next/navigation"
import { createBlog } from '../../actions/blogs'
import { useNotification } from "../../components/NotificationContext"

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, { 
    errors: {}, 
    values: { title: '', author: '', url: '' },
    success: false
  })
  const { showNotification } = useNotification()
  const router = useRouter()

  useEffect(() => {
    if (state.success) {
      showNotification("blog created")
      router.push("/blogs")
    }
  }, [state, showNotification, router])
  
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Create a new blog</h2>
      <form action={formAction}>
        <div className="mb-2 flex items-center">
          <label htmlFor="title" className="w-17 text-lg">Title</label>
          <input 
            id = "title" name="title" type="text" defaultValue={state.values?.title}
            className="border rounded px-2 py-1 w-60"
          />
          {state.errors?.title && <p style={{ color: "red" }}>{state.errors.title}</p>}
        </div>
        <div className="mb-2 flex items-center">
          <label htmlFor="author" className="w-17 text-lg">Author</label>
          <input 
            id ="author" name="author" type="text" defaultValue={state.values?.author}
            className="border rounded px-2 py-1 w-60"
          />
          {state.errors?.author && <p style={{ color: "red" }}>{state.errors.author}</p>}
        </div>
        <div className="mb-4 flex items-center">
          <label htmlFor="url" className="w-17 text-lg">URL</label>
          <input 
            id ="url" name="url" type="text" defaultValue={state.values?.url}
            className="border rounded px-2 py-1 w-60"
          /> 
          {state.errors?.url && <p style={{ color: "red" }}>{state.errors.url}</p>}
        </div>
        <button 
          type="submit" 
          data-testid="create-blog-button"
          className="text-white bg-blue-600 hover:bg-gray-500 px-3 py-1 rounded"
        >
          Create
        </button>
      </form>
    </div>
  )
}

export default NewBlog