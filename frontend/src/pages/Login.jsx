
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/register.css'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    console.log('Login form:', formData)

    alert('Login API will be connected soon.')
  }

  function handleGoogleSignIn() {
    alert('Google Sign-In will be integrated soon.')
  }

  return (
      <main className="register-page">
        <div className="register-container">

          <div className="register-header">
            <Link to="/" className="register-logo">
              ARISE
            </Link>

            <h1>Welcome Back</h1>
            <p>Sign in to access your Arise account.</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
              />
            </div>

            <label className="show-password">
              <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(event) =>
                      setShowPassword(event.target.checked)
                  }
              />
              Show password
            </label>

            <button
                type="submit"
                className="register-submit"
            >
              Sign In
            </button>

          </form>

          <div className="register-divider">
            <span>OR</span>
          </div>

          <button
              type="button"
              className="google-signin"
              onClick={handleGoogleSignIn}
          >
            <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt=""
            />
            Continue with Google
          </button>

          <p className="register-footer">
            Don't have an account?{' '}
            <Link to="/register">Create an account</Link>
          </p>

        </div>
      </main>
  )
}

export default Login
