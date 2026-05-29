import { BookOpenText, Database, LayoutDashboard } from 'lucide-react';

export function AboutPage() {
  return (
    <section className="page-container py-10 sm:py-14">
      <div className="surface-card-strong p-8 sm:p-10">
        <span className="eyebrow">About the project</span>
        <h1 className="section-heading mt-5">TechAcademy</h1>
        <p className="section-copy mt-4 max-w-3xl">
          TechAcademy is a study platform focused on text-based technical education. Instead of relying on long videos, it gives students clear reading lessons, structured course flows, and quizzes after every lesson.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <BookOpenText size={20} />,
              title: 'Text-first learning',
              description: 'Lessons are written like modern documentation so students can read, revisit, and learn calmly.',
            },
            {
              icon: <Database size={20} />,
              title: 'MongoDB-backed data',
              description: 'Courses, student counts, and course enrollment are loaded from the backend and stored in the database.',
            },
            {
              icon: <LayoutDashboard size={20} />,
              title: 'Personal dashboard',
              description: 'Each user can save courses, track lesson results, and continue from their own dashboard.',
            },
          ].map((item) => (
            <article key={item.title} className="surface-card p-6">
              <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white dark:bg-white dark:text-slate-950">{item.icon}</div>
              <h2 className="mt-5 text-xl font-black tracking-tight">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
