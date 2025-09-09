// src/components/LoginForm.jsx
import React, { useState } from 'react'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}

    if (!email.trim()) {
      errs.email = 'Email is required.'
    } else {
      const re = /^\S+@\S+\.\S+$/
      if (!re.test(email)) errs.email = 'Enter a valid email address.'
    }

    if (!password.trim()) {
      errs.password = 'Password is required.'
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.'
    }

    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    setErrors(v)

    if (Object.keys(v).length === 0) {
      setSubmitted(true)
      console.log('Simulated login for:', email)
    } else {
      setSubmitted(false)
    }
  }

  return (
    <div className="container">
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <h2>Login</h2>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="email-error" className="error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'password-error' : undefined}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p id="password-error" className="error" role="alert">
              {errors.password}
            </p>
          )}
        </div>

        <button type="submit" className="btn">Login</button>

        {submitted && (
          <div className="success" role="status">
            Login successful (simulated). Welcome back, {email}!
          </div>
        )}
      </form>
    </div>
  )
}
