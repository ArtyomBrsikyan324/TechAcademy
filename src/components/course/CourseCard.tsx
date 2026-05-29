import { ArrowRight, BookOpenText, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course } from '../../types/course';
import { formatStudentCount } from '../../utils/formatters';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-4xl border border-slate-200/80 bg-white/92 shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_80px_rgba(15,23,42,0.14)] dark:border-slate-800/85 dark:bg-slate-900/88 dark:text-white">
      <div className="relative overflow-hidden">
        <img
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          src={course.image}
          alt={course.title}
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/18 to-transparent" />
        <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-slate-900 backdrop-blur dark:bg-slate-950/80 dark:text-slate-50">
            {course.category}
          </span>
          <span className="rounded-full border border-white/40 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {course.difficulty}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 text-white">
          <span className="text-xs font-semibold text-white/90">{course.duration}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-3">
          <h3 className="text-2xl font-black leading-tight tracking-tight">{course.title}</h3>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{course.description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {course.topics.slice(0, 3).map((topic) => (
            <span key={topic} className="pill-badge">
              {topic}
            </span>
          ))}
        </div>

        <div className="grid gap-3 rounded-3xl border border-slate-200/80 bg-slate-50/80 p-4 text-sm text-slate-600 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-slate-300 sm:grid-cols-2">
          <span className="flex items-center gap-2"><Users size={15} /> {formatStudentCount(course.students)}</span>
          <span className="flex items-center gap-2 sm:col-span-2"><BookOpenText size={15} /> {course?.lessons?.length} text lessons with quizzes</span>
        </div>

        <div className="soft-divider flex items-center justify-between gap-4 pt-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Documentation style</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Read first, test after</p>
          </div>
          <Link className="button-primary px-4 py-2.5" to={`/courses/${course.id}`}>
            View course <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
