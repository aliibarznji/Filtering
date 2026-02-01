import { useState } from 'react';
import './LoginPage.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
git fetch origin main:tmp
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    console.log('Login attempt:', { email, password });
    alert('Login successful!');
  };

  return (
    <>
      <div className="page-container">
        <div className="login-wrapper">
          <div className="login-content">
            <h1>Welcome Back</h1>
            <p className="subtitle">Sign in to your account</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>

              {error && <div className="error-message">{error}</div>}

              <button type="submit" className="login-button">
                Sign In
              </button>
            </form>

            <div className="login-links">
              <a href="#forgot">Forgot password?</a>
              <span className="divider">•</span>
              <a href="#signup">Create account</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
