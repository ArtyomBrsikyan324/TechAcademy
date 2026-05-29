import { GraduationCap, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeToggleButton } from '../common/ThemeToggleButton';
import { useAuth } from '../../context/AuthContext';
import { UserMenu } from '../auth/UserMenu';

const navigationLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  // { to: '/my-courses', label: 'My Courses' },
  { to: '/about', label: 'About' },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2.5 text-sm font-semibold transition ${
    isActive
      ? 'bg-slate-950 text-white shadow-sm dark:bg-blue-600 dark:text-white'
      : 'text-slate-600 hover:bg-white/90 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-900/80 dark:hover:text-blue-300'
  }`;

export function WebsiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-slate-50/60 backdrop-blur-2xl dark:border-slate-800/80 dark:bg-slate-950/60">
      <div className="page-container">
        <div className="flex min-h-20 items-center justify-between gap-4">
          <Link className="flex items-center gap-3" to="/">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-slate-950 via-blue-700 to-cyan-500 text-white shadow-lg dark:from-blue-500 dark:via-cyan-500 dark:to-emerald-400">
              <GraduationCap size={24} />
            </span>
            <div>
              <p className="text-lg font-black tracking-tight">TechAcademy</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/72 p-1.5 shadow-sm backdrop-blur-xl dark:border-slate-800/85 dark:bg-slate-900/72 lg:flex">
            {navigationLinks.map((link) => (
              <NavLink key={link.to} className={navLinkClass} to={link.to}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            
            <ThemeToggleButton />
            {isAuthenticated && user ? (
              <UserMenu user={user} onLogout={logout} />
            ) : (
              <>
                <Link className="button-secondary hidden md:inline-flex" to="/login">
                  Login
                </Link>
                
              </>
            )}
            <button
              className="icon-button lg:hidden"
              type="button"
              onClick={() => setMobileMenuOpen((currentValue) => !currentValue)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-slate-200/70 bg-white/94 dark:border-slate-800/80 dark:bg-slate-950/94 lg:hidden">
          <div className="page-container py-4">
            <div className="surface-card p-4">
              <div className="grid gap-2">
                {navigationLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100/90 hover:text-blue-600 dark:text-slate-100 dark:hover:bg-slate-800/90 dark:hover:text-blue-300"
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    {link.to === '/dashboard' ? <LayoutDashboard size={16} className="text-slate-400" /> : null}
                  </NavLink>
                ))}
                {isAuthenticated ? (
                  <button
                    className="rounded-2xl px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-100/90 hover:text-blue-600 dark:text-slate-100 dark:hover:bg-slate-800/90 dark:hover:text-blue-300"
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                  >
                    Logout
                  </button>
                ) : (
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <NavLink className="button-secondary" to="/login" onClick={() => setMobileMenuOpen(false)}>
                      Login
                    </NavLink>
                    <NavLink className="button-primary" to="/signup" onClick={() => setMobileMenuOpen(false)}>
                      Sign Up
                    </NavLink>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
