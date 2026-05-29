import { ArrowRight, LockKeyhole, Mail, ShieldCheck} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const benefits = [
  'Open a cleaner dashboard with your saved courses.',
  'Continue reading lessons exactly where you stopped.',
  'Review test scores and manage your account settings.',
];

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/dashboard';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="page-container flex min-h-[calc(100vh-190px)] items-center py-10 sm:py-14">
      <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center">
        <div className="hidden lg:block">
          <h1 className="mt-6 text-5xl font-black tracking-tight text-slate-950 dark:text-slate-50">
            Open your dashboard and continue learning.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Sign in to access your saved courses, progress percentages, lesson quizzes, and account settings.
          </p>

          <div className="mt-8 surface-card max-w-xl p-6">
            <div className="flex items-center gap-3 text-blue-600 dark:text-blue-300">
              <ShieldCheck size={18} />
              <span className="text-sm font-semibold uppercase tracking-[0.18em]">What you get</span>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="surface-card-strong w-full max-w-xl justify-self-center p-8 sm:p-10">
          <span className="eyebrow">Login</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight">Sign in to your account</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Enter your email and password to open your dashboard.</p>

          {errorMessage ? (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
              {errorMessage}
            </div>
          ) : null}

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <label className="field-label">
              <span className="inline-flex items-center gap-2"><Mail size={16} /> Email</span>
              <input className="field-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label className="field-label">
              <span className="inline-flex items-center gap-2"><LockKeyhole size={16} /> Password</span>
              <input className="field-input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>
            <label className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
              Remember me
            </label>
            <button className="button-primary w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Login'} <ArrowRight size={16} />
            </button>
          </form>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
            <Link className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" to="/forgot-password">
              Forgot password?
            </Link>
            <Link className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300" to="/signup">
              Create account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
