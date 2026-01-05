// src/pages/Signup.tsx
import { useState } from 'react'
import api from '../services/api'
import { useNavigate, Link } from 'react-router-dom'

export default function Signup() {
  const [fullName, setfullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const navigate = useNavigate()

  // Normal Email/Password Signup
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await api.post('/signup', { 
        fullName, 
        email, 
        password 
      })

      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Signup failed! Try again.')
    } finally {
      setLoading(false)
    }
  }

  // GitHub Login
  // const handleGitHubSignup = () => {
  //   window.location.href = 'http://localhost:3333/auth/github'
  // }

  // Google Login
  const handleGoogleSignup = () => {
    window.location.href = 'http://localhost:3333/auth/google'
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Sign Up</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Normal Signup Form */}
        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              value={fullName}
              onChange={(e) => setfullName(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-blue-500"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-bold transition ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        {/* Divider */}
        <div className="my-8 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 text-gray-500 text-sm">OR</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* GitHub Button
        <button
          onClick={handleGitHubSignup}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-700 rounded-lg text-gray-800 font-medium hover:bg-gray-50 transition bg-white mb-3"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
          </svg>
          Continue with GitHub
        </button> */}

        {/* Google Button */}
        <button
          onClick={handleGoogleSignup}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition bg-white"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12.24 11.52v3.92h6.38c-.26 1.38-1.02 2.55-2.17 3.33v2.77h3.49c2.04-1.88 3.21-4.65 3.21-7.94 0-.76-.07-1.5-.2-2.22z"/>
            <path fill="#4285F4" d="M12.24 21c3.24 0 5.95-1.07 7.94-2.9l-3.49-2.77c-1.08.73-2.46 1.16-4.45 1.16-3.42 0-6.32-2.31-7.35-5.42H.96v2.86C2.93 18.88 6.78 21 12.24 21z"/>
            <path fill="#FBBC05" d="M4.89 12.93c-.1-.3-.16-.62-.16-.95s.06-.65.16-.95V8.17H.96C.35 9.47 0 10.7 0 12s.35 2.53.96 3.83z"/>
            <path fill="#34A853" d="M12.24 4.95c1.76 0 3.34.64 4.58 1.9l3.43-3.43C17.95.95 15.24 0 12.24 0 6.78 0 2.93 2.12.96 5.91l3.93 3.04c1.03-3.11 3.93-5.42 7.35-5.42z"/>
          </svg>
          Continue with Google
        </button>

        <p className="mt-8 text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
}