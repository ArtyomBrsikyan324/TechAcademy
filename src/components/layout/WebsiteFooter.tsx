import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function WebsiteFooter() {
  return (
    <footer className="relative z-10 border-t border-slate-200/70 bg-white/70 py-14 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/70">
      <div className="page-container grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <GraduationCap size={24} />
            </span>
            <div>
              <h3 className="text-lg font-black tracking-tight">TechAcademy</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Documentation-style learning for future developers.</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
            Learn with detailed text lessons, end-of-lesson quizzes, personal dashboards, and course progress saved to your account.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Platform</h4>
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link className="transition hover:text-blue-600 dark:hover:text-blue-400" to="/courses">Courses</Link>
            <Link className="transition hover:text-blue-600 dark:hover:text-blue-400" to="/my-courses">My Courses</Link>
            <Link className="transition hover:text-blue-600 dark:hover:text-blue-400" to="/dashboard">Dashboard</Link>
            <Link className="transition hover:text-blue-600 dark:hover:text-blue-400" to="/about">About</Link>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Legal</h4>
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link className="transition hover:text-blue-600 dark:hover:text-blue-400" to="/terms">Terms</Link>
            <Link className="transition hover:text-blue-600 dark:hover:text-blue-400" to="/dashboard/settings">Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
