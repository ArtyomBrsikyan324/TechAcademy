import { ArrowRight, LockKeyhole, Mail, User2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const highlights = ['Create your own course library.', 'Save progress for every lesson.', 'Open a cleaner dashboard in light or dark mode.'];

export function SignUpPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await signup({ name, email, password });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Sign up failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="page-container flex min-h-[calc(100vh-190px)] items-center py-10 sm:py-14">
      <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1fr)_500px] lg:items-center">
        <div className="hidden lg:block">
          <h1 className="mt-6 text-5xl font-black tracking-tight text-slate-950 dark:text-slate-50">
            Build your own course library and progress profile.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Create an account to save courses, keep test results, and continue from your dashboard anytime.
          </p>

          <div className="mt-8 surface-card max-w-xl p-6">
            <ul className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="surface-card-strong w-full max-w-xl justify-self-center p-8 sm:p-10">
          <span className="eyebrow">Sign Up</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight">Create your account</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Start learning from the dashboard with your own saved progress.</p>

          {errorMessage ? (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
              {errorMessage}
            </div>
          ) : null}

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <label className="field-label">
              <span className="inline-flex items-center gap-2"><User2 size={16} /> Name</span>
              <input className="field-input" type="text" value={name} onChange={(event) => setName(event.target.value)} required />
            </label>
            <label className="field-label">
              <span className="inline-flex items-center gap-2"><Mail size={16} /> Email</span>
              <input className="field-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label className="field-label">
              <span className="inline-flex items-center gap-2"><LockKeyhole size={16} /> Password</span>
              <input className="field-input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} required />
            </label>
            <button className="button-primary w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Create account'} <ArrowRight size={16} />
            </button>
          </form>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
            <Link className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" to="/login">
              Already have an account?
            </Link>
            <Link className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" to="/terms">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
