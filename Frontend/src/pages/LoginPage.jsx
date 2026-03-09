import React, { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import axios from 'axios'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const success = await axios.post('http://localhost:3000/api/auth/login', { email, password }, { withCredentials: true })
     if(success) {
      login()
      alert("User logged in successfully")
      navigate("/dashboard")
     }

    } catch (error) {
      alert("Failed to login")
    }
    
  }

  return (
    <div className="mx-auto max-w-md space-y-6">
      <h1 className="text-2xl font-semibold">Login</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label className="block text-sm text-slate-300">Email</label>
          <input
            type="email"
            className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="block text-sm text-slate-300">Password</label>
          <input
            type="password"
            className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full rounded bg-sky-600 py-2 text-sm font-medium hover:bg-sky-500"
        >
          Login
        </button>
      </form>
      <p className="text-sm text-slate-400">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="text-sky-400 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  )
}

export default LoginPage