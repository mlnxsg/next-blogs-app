import Link from 'next/link'
import { getUsers } from '../services/users'

const Users = async () => {
  const users = await getUsers()

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id}>
            <Link href={`/users/${user.username}`} className="hover:underline text-lg text-gray-600"><em>{user.name}</em></Link>
          </li>
        ))}
      </ul> 
    </div>
  )
}

export default Users