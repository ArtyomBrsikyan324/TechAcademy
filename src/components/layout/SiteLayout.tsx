import { Outlet } from 'react-router-dom';
import { WebsiteFooter } from './WebsiteFooter';
import { WebsiteHeader } from './WebsiteHeader';

export function SiteLayout() {
  return (
    <div className="app-shell flex min-h-screen flex-col text-slate-900 dark:text-slate-50">
      <WebsiteHeader />
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>
      <WebsiteFooter />
    </div>
  );
}
