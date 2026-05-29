import { BookMarked, CircleCheck ,ChartNoAxesColumn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import {
  getAverageLessonScorePercent,
  getCompletedLessonsCount,
  getCourseProgressPercent,
} from '../utils/courseProgress';
import { formatStudentCount } from '../utils/formatters';

export function MyCoursesPage() {
  const { user } = useAuth();
  const { courses, isLoading } = useCourses();
  const userKey = user?.id ?? user?.email ?? null;
  const enrolledCourseIds = user?.enrolledCourseIds ?? [];
  const myCourses = courses.filter((course) => enrolledCourseIds.includes(course.id));

  return (
    <section className="page-container py-8 sm:py-10">


      {isLoading ? (
        <div className="surface-card mt-8 p-8 text-center">Loading your courses...</div>
      ) : myCourses.length === 0 ? (
        <div className="surface-card mt-8 p-10 text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-blue-600 dark:text-white">
            <BookMarked size={22} />
          </span>
          <h2 className="mt-5 text-2xl font-black tracking-tight">No courses added yet</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-300">
            Go to the courses page and press <span className="font-semibold">Add to My Courses</span> to create your personal learning list.
          </p>
          <Link className="button-primary mt-6" to="/courses">
            Explore courses
          </Link>
        </div>
      ) : (
        <div className=" grid gap-10 xl:grid-cols-2">
          {myCourses.map((course) => {
            const progressPercent = getCourseProgressPercent(userKey, course);
            const completedLessons = getCompletedLessonsCount(userKey, course);
            const averageScore = getAverageLessonScorePercent(userKey, course);

            return (
              <article
                className="surface-card mx-auto max-w-105 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                key={course.id}
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105"
                    src={course.image}
                    alt={course.title}
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 text-[10px] font-semibold">
                    <span className="rounded-full bg-white/95 px-2.5 py-1 text-slate-900">
                      {course.category}
                    </span>

                    <span className="rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-white backdrop-blur">
                      {course.difficulty}
                    </span>

                    <span className="rounded-full border border-white/35 bg-white/10 px-3 py-1 text-white backdrop-blur">
                      {formatStudentCount(course.students)} students
                    </span>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="space-y-4 p-4">
                  <div>
                    <h2 className="line-clamp-2 text-xl font-black tracking-tight">
                      {course.title}
                    </h2>
                  </div>

                  {/* STATS */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="gradient-card rounded-2xl border border-blue-100/70 p-3 dark:border-blue-500/15">
                      <p className="text-[10px] flex gap-1 items-center font-semibold uppercase tracking-[0.18em] text-slate-400">
                        <ChartNoAxesColumn size={16} className="text-blue-600 dark:text-blue-400" />
                        Progress
                      </p>

                      <p className="mt-1 text-2xl font-black tracking-tight">
                        {progressPercent}%
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800/80 dark:bg-slate-950/50">
                      <p className="text-[10px] flex gap-1 items-center font-semibold uppercase tracking-[0.18em] text-slate-400">
                        <CircleCheck size={16} className="font-black dark:text-blue-400" />
                        Lessons
                      </p>

                      <p className="mt-1 text-2xl font-black tracking-tight">
                        {completedLessons}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800/80 dark:bg-slate-950/50">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Score
                      </p>

                      <p className="mt-1 text-2xl font-black tracking-tight">
                        {averageScore ?? 0}%
                      </p>
                    </div>
                  </div>

                  {/* PROGRESS */}
                  <div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-blue-600 to-cyan-500 transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      {course.lessons.length} lessons available
                    </p>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex gap-2">
                    <Link
                      className="button-primary flex-1 justify-center text-sm"
                      to={`/courses/${course.id}`}
                    >
                      Open
                    </Link>

                    <Link
                      className="button-secondary flex-1 justify-center text-sm"
                      to={`/courses/${course.id}/lessons/${course.lessons[0].id}`}
                    >
                      Continue
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
