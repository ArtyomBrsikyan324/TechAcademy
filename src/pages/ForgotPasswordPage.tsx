import { Mail } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page-container flex min-h-[calc(100vh-190px)] items-center justify-center py-10 sm:py-14">
      <div className="surface-card-strong w-full max-w-xl p-8 sm:p-10">
        <span className="eyebrow">Password recovery</span>
        <h1 className="mt-5 text-4xl font-black tracking-tight">Forgot password</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          Enter your email and we will send you a password reset link.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <label className="field-label">
            <span className="inline-flex items-center gap-2">
              <Mail size={16} /> Email
            </span>
            <input
              className="field-input"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <button className="button-primary w-full" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>

        {submitted && (
          <p className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
            If this email exists, a reset link has been sent.
          </p>
        )}

        {error && (
          <p className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}