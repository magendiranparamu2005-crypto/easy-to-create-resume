import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, Mail, UserPlus } from 'lucide-react';
import { loginUser, registerUser, resetUserPassword } from '../api';
import '../App.css';

function AuthPage({ initialMode = 'login', onAuthSuccess, onBack }) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup' | 'reset'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  function switchMode(nextMode) {
    setMode(nextMode);
    setPassword('');
    setConfirmPassword('');
    setStatus({ type: '', text: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    setStatus({ type: '', text: '' });

    if ((mode === 'signup' || mode === 'reset') && password !== confirmPassword) {
      setStatus({
        type: 'error',
        text: 'Passwords do not match. Please check and try again.',
      });
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        const user = await loginUser({ email: cleanEmail, password });
        await onAuthSuccess(user);
        return;
      }

      if (mode === 'signup') {
        const user = await registerUser({
          fullName: fullName.trim(),
          email: cleanEmail,
          password,
        });
        await onAuthSuccess(user);
        return;
      }

      if (mode === 'reset') {
        const res = await resetUserPassword({
          email: cleanEmail,
          newPassword: password,
        });
        setPassword('');
        setConfirmPassword('');
        setMode('login');
        setStatus({
          type: 'success',
          text: res.message || 'Password updated! You can now log in with your email.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Authentication failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="account-page">
      <button type="button" onClick={onBack} className="back-btn">
        <ArrowLeft size={18} />
        Back
      </button>

      <section className="account-card" aria-labelledby="account-title">
        <div className="auth-tabs" role="tablist" aria-label="Account options">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => switchMode('login')}
          >
            <Mail size={16} />
            Login with Email
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => switchMode('signup')}
          >
            <UserPlus size={16} />
            Create New Account
          </button>
        </div>

        <h1 id="account-title">
          {mode === 'login' && 'Welcome back'}
          {mode === 'signup' && 'Create your account'}
          {mode === 'reset' && 'Reset password'}
        </h1>
        <p>
          {mode === 'login' && 'Sign in with your email and password to access your saved MySQL resumes.'}
          {mode === 'signup' && 'Create a new account to save your resume drafts and formats in MySQL.'}
          {mode === 'reset' && 'Enter your registered email and choose a new password.'}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <>
              <label htmlFor="account-name">Full Name</label>
              <input
                id="account-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </>
          )}

          <label htmlFor="account-email">Email Address</label>
          <input
            id="account-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="account-password">
            {mode === 'reset' ? 'New Password' : 'Password'}
          </label>
          <div className="password-field">
            <input
              id="account-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              minLength={mode === 'login' ? 1 : 8}
              placeholder={mode === 'login' ? 'Enter your password' : 'At least 8 characters'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide secret text' : 'Reveal secret text'}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {(mode === 'signup' || mode === 'reset') && (
            <>
              <label htmlFor="account-confirm-password">Confirm Password</label>
              <input
                id="account-confirm-password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                minLength={8}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </>
          )}

          <button type="submit" className="create-btn" disabled={submitting}>
            {submitting
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login'
                : mode === 'signup'
                  ? 'Create New Account'
                  : 'Update Password'}
          </button>

          {status.text && (
            <p
              className={`account-message ${status.type === 'success' ? 'success' : ''}`}
              role="status"
            >
              {status.text}
            </p>
          )}
        </form>

        <div className="auth-footer-links">
          {mode === 'login' && (
            <>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => switchMode('reset')}
              >
                <KeyRound size={14} /> Forgot password?
              </button>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => switchMode('signup')}
              >
                New here? Create new account
              </button>
            </>
          )}
          {mode === 'signup' && (
            <button
              type="button"
              className="text-link-btn"
              onClick={() => switchMode('login')}
            >
              Already have an account? Login with email
            </button>
          )}
          {mode === 'reset' && (
            <button
              type="button"
              className="text-link-btn"
              onClick={() => switchMode('login')}
            >
              Back to Login
            </button>
          )}
        </div>
      </section>
    </main>
  );
}

export default AuthPage;
