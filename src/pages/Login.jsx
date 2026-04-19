import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()

  // Redirect if already logged in
  if (isAuthenticated) {
    return <Navigate to="/home" replace />
  }

  const validate = () => {
    const newErrors = {}
    if (!email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Invalid email format'
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 4) newErrors.password = 'Minimum 4 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const result = await login(email, password)
      if (result.success) {
        toast.success('Connection Established')
        navigate('/home')
      }
    } catch (err) {
      toast.error('Authentication Failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-surface font-sans text-on-surface min-h-screen flex flex-col">
      <Navbar variant="login" />

      <main className="flex-grow flex items-center justify-center px-6 py-12 tonal-shift-bg">
        <div className="w-full max-w-md">
          {/* Authentication Card */}
          <div className="bg-surface-container-lowest premium-shadow rounded-xl overflow-hidden transition-transform duration-500 hover:scale-[1.01]">
            <div className="p-8 md:p-12">
              {/* Identity Section */}
              <div className="mb-10 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-container mb-6">
                  <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-on-primary-fixed mb-2">Access Portal</h1>
                <p className="text-on-surface-variant text-sm font-medium">Verify your identity to enter the archive.</p>
              </div>

              {/* Input Fields */}
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2 ml-1">
                    Email Address
                  </label>
                  <input
                    className={`w-full px-4 py-4 bg-surface-container-high rounded-lg border-none focus:ring-2 focus:ring-primary-container focus:bg-surface-container-lowest transition-all duration-300 text-sm placeholder:text-outline-variant ${errors.email ? 'ring-2 ring-error' : ''}`}
                    placeholder="name@lexasystems.com"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: '' })) }}
                  />
                  {errors.email && <p className="text-error text-xs mt-1 ml-1">{errors.email}</p>}
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2 ml-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Password</label>
                    <a className="text-[10px] font-bold uppercase tracking-widest text-on-tertiary-container hover:underline" href="#">Forgot Password?</a>
                  </div>
                  <input
                    className={`w-full px-4 py-4 bg-surface-container-high rounded-lg border-none focus:ring-2 focus:ring-primary-container focus:bg-surface-container-lowest transition-all duration-300 text-sm placeholder:text-outline-variant ${errors.password ? 'ring-2 ring-error' : ''}`}
                    placeholder="••••••••"
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: '' })) }}
                  />
                  {errors.password && <p className="text-error text-xs mt-1 ml-1">{errors.password}</p>}
                </div>

                <button
                  className="w-full py-4 bg-primary-container text-white rounded-xl font-semibold tracking-tight active:scale-95 transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Establishing...
                    </>
                  ) : (
                    'Establish Connection'
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-10">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-outline-variant opacity-20"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-[0.2em] font-bold">
                  <span className="bg-surface-container-lowest px-4 text-on-surface-variant">Federated Auth</span>
                </div>
              </div>

              {/* Social Logins */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-low hover:bg-surface-container-high rounded-lg transition-colors duration-200">
                  <span className="material-symbols-outlined text-lg">terminal</span>
                  <span className="text-xs font-bold uppercase tracking-wider">Enterprise</span>
                </button>
                <button className="flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-low hover:bg-surface-container-high rounded-lg transition-colors duration-200">
                  <span className="material-symbols-outlined text-lg">fingerprint</span>
                  <span className="text-xs font-bold uppercase tracking-wider">Biometric</span>
                </button>
              </div>
            </div>

            {/* Footer Action */}
            <div className="bg-surface-container-low p-6 text-center">
              <p className="text-xs text-on-surface-variant font-medium">
                New entity? <a className="text-on-primary-fixed font-bold hover:underline" href="#">Request Authorization</a>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
