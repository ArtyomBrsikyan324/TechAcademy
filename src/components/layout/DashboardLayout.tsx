import {
  BookMarked,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  Trophy,
} from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserMenu } from '../auth/UserMenu';
import { ThemeToggleButton } from '../common/ThemeToggleButton';


const dashboardLinks = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, helper: 'Progress, focus, and activity' },
  { to: 'my-courses', label: 'My Courses', icon: BookMarked, helper: 'Saved courses and next lessons' },
  { to: '/dashboard/tests', label: 'Tests', icon: Trophy, helper: 'Quiz results and performance' },
];

const pageMeta: Record<string, { eyebrow: string; title: string; description: string }> = {
  '/dashboard': {
    eyebrow: 'Student workspace',
    title: 'Dashboard overview',
    description: 'Track course progress, continue lessons, and keep the workspace focused.',
  },
  '/dashboard/tests': {
    eyebrow: 'Assessments',
    title: 'Tests',
    description: 'Review lesson quizzes and stay consistent across every course.',
  },
  '/dashboard/my-courses': {
    eyebrow: 'Learning library',
    title: 'My courses',
    description: 'Open your saved courses, continue lessons, and manage your learning list.',
  },
  '/dashboard/settings': {
    eyebrow: 'Account controls',
    title: 'Settings',
    description: 'Manage profile information, password, and workspace preferences.',
  },
};

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  console.log(location);
  
  const currentPage = pageMeta[location.pathname] ?? pageMeta['/dashboard'];

  return (
    <div className="app-shell min-h-screen text-slate-900 dark:text-slate-50 lg:grid lg:h-screen lg:grid-cols-[292px_minmax(0,1fr)] lg:overflow-hidden">
      <aside className="dashboard-sidebar border-b lg:h-screen lg:overflow-hidden lg:border-b-0">
        <div className="flex h-full flex-col">
          <div className="border-b border-slate-200/70 px-5 h-20 flex items-center dark:border-slate-800/80 sm:px-6 lg:px-6">
            <NavLink to="/" className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-slate-950 via-blue-700 to-cyan-500 text-white shadow-lg dark:from-blue-500 dark:via-cyan-500 dark:to-emerald-400">
                <GraduationCap size={24} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-black tracking-tight text-slate-950 dark:text-slate-50">TechAcademy</p>
                <p className="mt-1 truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                  Learning dashboard
                </p>
              </div>
            </NavLink>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5 lg:px-5 lg:py-5">
            <div className="space-y-5">
              <section className="surface-card p-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-slate-950 via-blue-600 to-cyan-500 text-sm font-bold uppercase text-white shadow-lg dark:from-blue-500 dark:via-cyan-500 dark:to-emerald-400">
                    {user?.name?.[0] ?? 'S'}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-base font-bold text-slate-950 dark:text-slate-50">{user?.name ?? 'Student'}</p>
                    <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                      {user?.email ?? 'student@techacademy.dev'}
                    </p>
                    
                  </div>
                </div>
              </section>

              <section className="surface-card p-3">
                <div className="px-3 pb-3 pt-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    Navigation
                  </p>
                </div>

                <nav className="space-y-2">
                  {dashboardLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        end={link.to === '/dashboard'}
                        className={({ isActive }) =>
                          `group relative block overflow-hidden rounded-[1.6rem] border px-4 py-3.5 transition-all duration-200 ${
                            isActive
                              ? 'border-transparent bg-slate-950 text-white shadow-[0_18px_34px_rgba(15,23,42,0.16)] dark:bg-blue-600'
                              : 'border-slate-200/80 bg-white/70 text-slate-700 hover:border-blue-200 hover:bg-white/95 hover:text-blue-600 dark:border-slate-800/85 dark:bg-slate-950/36 dark:text-slate-200 dark:hover:border-blue-500/30 dark:hover:bg-slate-900/80 dark:hover:text-blue-300'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <div className="flex items-center gap-3">
                            <span
                              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition ${
                                isActive
                                  ? 'bg-white/14 text-white'
                                  : 'bg-slate-950 text-white dark:bg-blue-600'
                              }`}
                            >
                              <Icon size={18} />
                            </span>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold">{link.label}</p>
                              <p className={`mt-1 truncate text-xs ${isActive ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
                                {link.helper}
                              </p>
                            </div>

                            <ChevronRight
                              size={16}
                              className={`shrink-0 transition ${isActive ? 'translate-x-0 text-white/75' : 'text-slate-400 group-hover:translate-x-0.5 dark:text-slate-500'}`}
                            />
                          </div>
                        )}
                      </NavLink>
                    );
                  })}
                </nav>
              </section>

              
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0 lg:h-screen lg:overflow-y-auto">
       <header className="dashboard-topbar min-h-20 py-3 flex items-center justify-between sticky top-0 z-30">
          <div className="page-container">
            <div className="flex flex-col p-1 gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 ">
                
                <h1 className="truncate text-5xl leading-tight font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-[2rem]">
                  {currentPage.title}
                </h1>
                
              </div>

              <div className="flex items-center gap-3 self-start md:self-auto">
                <ThemeToggleButton />
                {user ? (
                  <UserMenu
                    user={user}
                    onLogout={logout}
                    showDashboardLink={false}
                    showLogout
                    showNameOnDesktop
                  />
                ) : null}
              </div>
            </div>
          </div>
        </header>

        <main className="page-container pb-10 pt-6 lg:pb-12 lg:pt-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
