import { Clock3, FileQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { buildTestsFromCourses } from '../utils/testBuilders';

export function DashboardTestsPage() {
  const { courses } = useCourses();
  const testList = buildTestsFromCourses(courses);

  return (
    <div className="space-y-8">
     

      <section className="grid gap-6 lg:grid-cols-2">
        {testList.map((test) => (
          <article className="surface-card flex flex-col justify-between p-6" key={test.id}>
            <div className="flex items-center gap-3">
              <span className="inline-flex px-2 py-3  items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                <FileQuestion size={20} />
              </span>
              <div>
                <h3 className="text-2xl font-black tracking-tight">{test.title}</h3>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.3rem] border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-950/50">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Duration</p>
                <p className="mt-2 flex items-center gap-2 text-lg font-bold"><Clock3 size={16} /> {test.durationMinutes} minutes</p>
              </div>
              <div className="rounded-[1.3rem] border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-950/50">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Questions</p>
                <p className="mt-2 text-lg font-bold">{test.questions.length}</p>
              </div>
            </div>
            <Link className="button-primary mt-6" to={`/dashboard/tests/${test.id}`}>
              Start test
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
