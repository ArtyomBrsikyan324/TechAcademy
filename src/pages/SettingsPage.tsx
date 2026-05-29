import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { LockKeyhole, Save, ShieldCheck, User2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function SettingsPage() {
  const { user, updateProfile, changePassword } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [isProfileSubmitting, setIsProfileSubmitting] = useState(false);
  const [isPasswordSubmitting, setIsPasswordSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      return;
    }

    setName(user.name);
    setEmail(user.email);
  }, [user]);

  const joinedDate = useMemo(() => {
    if (!user?.createdAt) {
      return 'Recently';
    }

    return new Date(user.createdAt).toLocaleDateString();
  }, [user?.createdAt]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileError('');
    setProfileSuccess('');
    setIsProfileSubmitting(true);

    try {
      const message = await updateProfile({ name, email });
      setProfileSuccess(message);
    } catch (error) {
      setProfileError(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setIsProfileSubmitting(false);
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match');
      return;
    }

    setIsPasswordSubmitting(true);

    try {
      const message = await changePassword({ currentPassword, newPassword });
      setPasswordSuccess(message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : 'Failed to change password');
    } finally {
      setIsPasswordSubmitting(false);
    }
  }

  return (
   <section className="page-container flex justify-center py-8">
  <div className="w-full max-w-212 rounded-4xl border border-slate-200/70 bg-white/80 p-6 shadow-2xl backdrop-blur dark:border-slate-800/80 dark:bg-slate-900/80">

    <div className="mb-8 flex items-center gap-5 border-b border-slate-200/70 pb-6 dark:border-slate-800/70">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-blue-600 via-cyan-500 to-sky-400 text-4xl font-black uppercase text-white shadow-xl">
        {user.name[0]}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500">
          Account Settings
        </p>

        <h1 className="truncate text-4xl font-black tracking-tight text-slate-900 dark:text-white">
          {user.name}
        </h1>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your profile and security settings
        </p>
      </div>
    </div>

    <div className="mb-6 grid gap-4 sm:grid-cols-3">
      {[
        { label: 'User name', value: user.name },
        { label: 'Email', value: user.email },
        { label: 'Joined', value: joinedDate },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
            {item.label}
          </p>

          <p className="mt-2 truncate text-base font-bold text-slate-900 dark:text-white">
            {item.value}
          </p>
        </div>
      ))}
    </div>

    {(profileError || profileSuccess) && (
      <div className="mb-4">
        {profileError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
            {profileError}
          </div>
        ) : null}

        {profileSuccess ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
            {profileSuccess}
          </div>
        ) : null}
      </div>
    )}

    {(passwordError || passwordSuccess) && (
      <div className="mb-4">
        {passwordError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
            {passwordError}
          </div>
        ) : null}

        {passwordSuccess ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
            {passwordSuccess}
          </div>
        ) : null}
      </div>
    )}

    <div className="grid gap-6 lg:grid-cols-2">

      <form
        className="rounded-3xl border border-slate-200/70 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-950/40"
        onSubmit={handleProfileSubmit}
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
            <User2 size={18} />
          </div>

          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Profile
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Update your username
            </p>
          </div>
        </div>

        <label className="field-label">
          <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold">
            <User2 size={15} />
            User name
          </span>

          <input
            className="field-input"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            minLength={2}
            required
          />
        </label>

        <button
          className="button-primary mt-5 w-full justify-center"
          type="submit"
          disabled={isProfileSubmitting}
        >
          <Save size={16} />
          {isProfileSubmitting ? 'Saving...' : 'Save Changes'}
        </button>
      </form>

      <form
        className="rounded-3xl border border-slate-200/70 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-950/40"
        onSubmit={handlePasswordSubmit}
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500">
            <ShieldCheck size={18} />
          </div>

          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Security
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Change your password
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="field-label">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold">
              <LockKeyhole size={15} />
              Current password
            </span>

            <input
              className="field-input"
              type="password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              required
            />
          </label>

          <label className="field-label">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold">
              <LockKeyhole size={15} />
              New password
            </span>

            <input
              className="field-input"
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              minLength={6}
              required
            />
          </label>

          <label className="field-label">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold">
              <LockKeyhole size={15} />
              Confirm password
            </span>

            <input
              className="field-input"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              minLength={6}
              required
            />
          </label>
        </div>

        <button
          className="button-primary mt-5 w-full justify-center"
          type="submit"
          disabled={isPasswordSubmitting}
        >
          <Save size={16} />
          {isPasswordSubmitting ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  </div>
</section>
  );
}
