import { redirect, notFound } from 'next/navigation'

import { markAsRead } from '../actions/blogs'
import { getCurrentUser } from '../services/session'
import { getUserWithReadingLists } from '../services/users'
import GenerateTokenButton from '../components/GenerateTokenButton'

const Me = async () => {
  const user = await getCurrentUser()
  if (!user) redirect ('/login')

  const userWithRl = await getUserWithReadingLists(user.id)
  if (!userWithRl) notFound()

  return (
    <div className="shadow max-w-2xl mx-auto p-6 mt-10">
      <h2 data-testid="user-profile" className="text-2xl font-bold mb-4">My Profile</h2>
      <div>
        <div className="flex gap-2 mb-2">
          <span className="font-bold">Name:</span>
          <span data-testid="user-name">{user.name}</span>
        </div>
        <div className="flex gap-2 mb-2">
          <span className="font-bold">Username:</span>
          <span data-testid="user-username">{user.username}</span>
        </div>
      </div>

      <hr className="my-6 border" />

      <h3 data-testid="reading-list-section" className="text-xl font-bold mb-4">Reading List</h3>
      <div>
        {userWithRl.readingLists.length === 0
          ? <span data-testid="empty-reading-list" className="text-gray-600 italic">No blogs in reading list</span>
          : <div>
              <h4 className="text-lg text-gray-600 font-bold mb-2">
                Unread ({userWithRl.readingLists.filter(item => !item.read).length})
              </h4>
              {userWithRl.readingLists.filter(item => !item.read).length === 0
                ? <span data-testid="no-unread-blogs" className="text-gray-600 italic">No unread blogs.</span>
                : <ul data-testid="unread-section" className="space-y-2 mb-4">
                    {userWithRl.readingLists.filter(item => !item.read).map(item => 
                      <li 
                        key={item.blogId} 
                        className="bg-yellow-50 rounded p-3 flex items-center justify-between"
                      >
                        <a 
                          href={item.blog?.url} rel="noopener noreferrer" 
                          className="text-blue-600 hover:underline"
                        >
                          {item.blog?.title}
                        </a>
                        <form action={markAsRead}>
                          <input type='hidden' name='blogId' value={item.blogId} />
                          <input type='hidden' name='userId' value={user.id} />
                          <button 
                            type="submit"
                            data-testid="mark-read-"
                            className="ml-4 bg-green-600 text-white rounded px-2 py-1 hover:bg-gray-500"
                          >
                            mark as read
                          </button>
                        </form>
                      </li>
                    )}
                  </ul>
              }
              

              <h4 className="text-lg text-gray-600 font-bold mb-2">
                Read ({userWithRl.readingLists.filter(item => item.read).length})
              </h4>
              <ul className="space-y-2">
                {userWithRl.readingLists.filter(item => item.read).map(item => 
                  <li key={item.blogId} className="bg-green-50 rounded p-3">
                    <a 
                      href={item.blog?.url} rel="noopener noreferrer" 
                      className="text-blue-600 hover:underline"
                    >
                      {item.blog?.title}
                    </a>
                  </li>
                )}
              </ul>
            </div>
        }
      </div>

      <hr className="my-6 border" />

      <h3 data-testid="api-token-section" className="text-xl font-bold mb-4">API Token</h3>
      <div className="rounded bg-gray-50 p-4 mb-4">
        <div className="mb-2">Current Token:</div>
        <div data-testid="token-display">
          {user.token 
            ? <span data-testid="api-token" className="rounded bg-gray-100 pl-2 py-1">{user.token}</span> 
            : <span data-testid="no-token-message" className="text-red-600">{'No token has been generated yet'}</span>}
        </div>
      </div>
      <GenerateTokenButton />
    </div>
  )
}

export default Me