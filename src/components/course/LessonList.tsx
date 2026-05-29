import { ArrowRight, BookOpenCheck, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course, Lesson } from '../../types/course';
import {
  getLessonProgress,
  getLessonProgressPercent,
} from '../../utils/courseProgress';

function getLessonIcon(lesson: Lesson) {
  if (lesson.type === 'quiz') return <BookOpenCheck size={16} />;
  return <FileText size={16} />;
}

interface LessonListProps {
  course: Course;
  useDashboardPath?: boolean;
  userKey?: string | null;
}

export function LessonList({ course, useDashboardPath = false, userKey }: LessonListProps) {
  const prefix = useDashboardPath ? '/dashboard/courses' : '/courses';

  return (
    <div className="surface-card p-6 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Course roadmap</span>
          <h3 className="mt-4 text-2xl font-black tracking-tight">Course lessons</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Read each lesson carefully and then complete the quiz to save your progress.
          </p>
        </div>
        <div className="pill-badge">{course.lessons?.length} lessons</div>
      </div>

      <div className="mt-6 space-y-4">
        {course.lessons?.map((lesson, index) => {
          const lessonProgress = getLessonProgress(userKey, course.id, lesson.id);
          const progressPercent = getLessonProgressPercent(lessonProgress);
          const resultPercent = lessonProgress?.scorePercent;

          return (
            <Link
              key={lesson.id}
              className="group block rounded-[1.6rem] border border-slate-200/80 bg-slate-50/80 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white dark:border-slate-800/80 dark:bg-slate-950/50 dark:hover:bg-slate-950"
              to={`${prefix}/${course.id}/lessons/${lesson.id}`}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                      {getLessonIcon(lesson)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Lesson {index + 1}</p>
                      <h4 className="truncate text-lg font-bold text-slate-900 transition group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                        {lesson.title}
                      </h4>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{lesson.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  <span className="pill-badge">{lesson.duration}</span>
                  <span className="pill-badge">{lesson.questions.length} questions</span>
                </div>
              </div>

              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                <div
                  className="h-full rounded-full bg-linear-to-r from-blue-600 to-cyan-500 transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                    Progress {progressPercent}%
                  </span>
                  {typeof resultPercent === 'number' ? (
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      Result {resultPercent}%
                    </span>
                  ) : null}
                </div>
                <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400">
                  Open lesson <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
