import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="page-container py-16 sm:py-20">
      <div className="surface-card-strong p-10 text-center sm:p-14">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
          <Compass size={26} />
        </span>
        <h1 className="mt-6 text-5xl font-black tracking-tight">404</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link className="button-primary mt-6" to="/">Go home</Link>
      </div>
    </section>
  );
}
