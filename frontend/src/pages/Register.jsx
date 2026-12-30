
import { useState } from 'react'
import { Link } from 'react-router-dom'
import "../styles/register.css"

function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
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

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.')
      return
    }

    console.log('Registration form:', formData)
    alert('Registration form is ready. Authentication will be connected soon.')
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

            <h1>Create your account</h1>
            <p>Join Arise and discover your style.</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
              />
            </div>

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
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                  type={showPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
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

            <button type="submit" className="register-submit">
              Create Account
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
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>

        </div>
      </main>
  )
}

export default Register
