import { LayoutDashboard, LogOut, Settings } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { AuthUser } from '../../types/auth';

type UserMenuProps = {
  user: AuthUser;
  onLogout: () => void;
  showNameOnDesktop?: boolean;
  showLogout?: boolean;
  showDashboardLink?: boolean;
};

export function UserMenu({
  user,
  onLogout,
  showLogout = true,
  showDashboardLink = true,
}: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  function handleLogoutClick() {
    setIsOpen(false);
    onLogout();
    navigate('/login', { replace: true });
  }

  const menuItemClass =
    'flex items-center gap-3 rounded-[1.2rem] border border-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-200/80 hover:bg-slate-100/90 hover:text-blue-600 dark:text-slate-200 dark:hover:border-slate-800/80 dark:hover:bg-slate-800/90 dark:hover:text-blue-300';

  return (
    <div className="relative" ref={containerRef}>
      <button
        className="rounded-full  text-slate-700 shadow-sm backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 dark:border-slate-800/85 dark:bg-slate-900/82 dark:text-slate-100 dark:hover:text-blue-300"
        type="button"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Open user menu"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-slate-950 via-blue-600 to-cyan-500 text-sm font-bold uppercase text-white shadow-lg dark:from-blue-500 dark:via-cyan-500 dark:to-emerald-400">
          {user.name[0]}
        </span>

      </button>

      {isOpen ? (
        <div
          className="absolute right-0 top-[calc(100%+0.75rem)] z-40 w-78 rounded-[1.75rem] border border-slate-200/85 bg-white/96 p-3 shadow-[0_30px_80px_rgba(15,23,42,0.2)] backdrop-blur-2xl dark:border-slate-800/85 dark:bg-slate-950/96"
          role="menu"
        >
          <div className="rounded-[1.45rem] border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/75">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-slate-950 via-blue-600 to-cyan-500 text-base font-bold uppercase text-white shadow-lg dark:from-blue-500 dark:via-cyan-500 dark:to-emerald-400">
                {user.name[0]}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950 dark:text-slate-50">{user.name}</p>
                <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">
                  Account menu
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 grid gap-1.5">
            {showDashboardLink ? (
              <Link
                className={menuItemClass}
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                role="menuitem"
              >
                <LayoutDashboard size={17} />
                <span>Dashboard</span>
              </Link>
            ) : null}

            <Link
              className={menuItemClass}
              to="/dashboard/settings"
              onClick={() => setIsOpen(false)}
              role="menuitem"
            >
              <Settings size={17} />
              <span>Settings</span>
            </Link>

            {showLogout ? (
              <>
                <div className="soft-divider my-1" />

                <button
                  className={`${menuItemClass} w-full text-left`}
                  type="button"
                  onClick={handleLogoutClick}
                  role="menuitem"
                >
                  <LogOut size={17} />
                  <span>Log out</span>
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
