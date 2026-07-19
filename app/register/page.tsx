'use client'

import { useActionState } from 'react'
import { registerUser } from "../actions/users"

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, { 
    errors: {},
    values: { username: '', name: '', password: '', passwordConfirm: '' }
  })
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form action={formAction}>
        <div className="mb-4 flex items-center">
          <label htmlFor="username" className="w-22 text-lg">Username</label>
          <input id="username" type="text" name="username" defaultValue={state.values?.username} className="border rounded mx-2 px-2 py-1 w-60" />
          {state.errors?.username && <p data-testid="username-error" style={{ color: 'red' }}>{state.errors.username}</p>}
        </div>
        <div className="mb-4 flex items-center">
          <label htmlFor="name" className="w-22 text-lg">Name</label>
          <input id="name" type="text" name="name" defaultValue={state.values?.name} className="border rounded mx-2 px-2 py-1 w-60" />
        </div>
        <div className="mb-2 flex items-center">
          <label htmlFor="password" className="w-22 text-lg">Password</label>
          <input id="password" type="password" name="password" defaultValue={state.values?.password} className="border rounded mx-2 px-2 py-1 w-60" />
          {state.errors?.password && <p style={{ color: 'red' }}>{state.errors.password}</p>}
        </div>
        <div className="mb-4 flex items-center">
          <label htmlFor="passwordConfirm" className="w-22 text-lg leading-tight py-1">Confirm Password</label>
          <input id="passwordConfirm" type="password" name="passwordConfirm" defaultValue={state.values?.passwordConfirm} className="border rounded mx-2 px-2 py-1 w-60" />
          {state.errors?.confirm && <p data-testid="passwordConfirm-error" style={{ color: 'red' }}>{state.errors.confirm}</p>}
        </div>
        <button type="submit" data-testid="register-button" className="text-white bg-blue-600 hover:bg-gray-500 px-3 py-1 rounded">Register</button>
      </form>
    </div>
  )
}