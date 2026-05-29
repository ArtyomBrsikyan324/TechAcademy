import type { ReactNode } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesColumn,
  CircleCheckBig,
  Clock3,
  PlayCircle,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import {
  getAverageLessonScorePercent,
  getCompletedLessonsCount,
  getCourseProgressPercent,
} from '../utils/courseProgress';

function getFocusCourse<T extends { id: string }>(
  coursesWithProgress: Array<
    T & { progress?: number }
  > = [],
): (T & { progress?: number }) | null {
  if (!Array.isArray(coursesWithProgress)) {
    return null;
  }

  const inProgressCourse = coursesWithProgress
    .filter(
      (course) =>
        (course?.progress || 0) > 0 &&
        (course?.progress || 0) < 100
    )
    .sort(
      (firstCourse, secondCourse) =>
        (secondCourse?.progress || 0) -
        (firstCourse?.progress || 0)
    )[0];

  if (inProgressCourse) {
    return inProgressCourse;
  }

  const notStartedCourse =
    coursesWithProgress.find(
      (course) => (course?.progress || 0) === 0
    );

  return (
    notStartedCourse ??
    coursesWithProgress?.[0] ??
    null
  );
}

type ProgressRingProps = {
  value: number;
  label: string;
  helper: string;
};

function ProgressRing({ value, label, helper }: ProgressRingProps) {
  const safeValue = Math.max(0, Math.min(100, value));
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (safeValue / 100) * circumference;

  return (
    <div className="rounded-[1.8rem] border border-slate-200/80 bg-white/78 p-5 dark:border-slate-800/80 dark:bg-slate-950/55">
      <div className="flex items-center gap-4">
        <div className="relative h-24 w-24 shrink-0">
          <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96" fill="none" aria-hidden="true">
            <circle cx="48" cy="48" r={radius} stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-800" />
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke="url(#dashboard-progress)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
            <defs>
              <linearGradient id="dashboard-progress" x1="8" y1="8" x2="88" y2="88" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563eb" />
                <stop offset="1" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-black tracking-tight text-slate-950 dark:text-slate-50">{safeValue}%</span>
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">{label}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{helper}</p>
        </div>
      </div>
    </div>
  );
}

type MetricCardProps = {
  icon: ReactNode;
  label: string;
  value: string | number;
  helper: string;
};

function MetricCard({ icon, label, value, helper }: MetricCardProps) {
  return (
    <article className="surface-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-4xl">{value}</p>
        </div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-blue-600">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{helper}</p>
    </article>
  );
}

export function DashboardHomePage() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const userKey = user?.id ?? user?.email ?? null;
  const enrolledCourseIds = user?.enrolledCourseIds ?? [];
  const myCourses = courses?.filter((course) => enrolledCourseIds.includes(course.id));
  const completedLessons = myCourses?.reduce((total, course) => total + getCompletedLessonsCount(userKey, course), 0);
  const totalLessons = myCourses?.reduce((total, course) => total + course.lessons.length, 0);
  const averageProgress = myCourses?.length > 0
    ? Math.round(myCourses.reduce((sum, course) => sum + getCourseProgressPercent(userKey, course), 0) / myCourses.length)
    : 0;
  const averageScore = myCourses?.length > 0
    ? Math.round(
      myCourses.reduce((sum, course) => sum + (getAverageLessonScorePercent(userKey, course) ?? 0), 0) / myCourses.length,
    )
    : 0;

  const myCoursesWithProgress = myCourses?.map((course) => ({
    ...course,
    progress: getCourseProgressPercent(userKey, course),
    completedCount: getCompletedLessonsCount(userKey, course),
    averageLessonScore: getAverageLessonScorePercent(userKey, course) ?? 0,
  }));

  const focusCourse = getFocusCourse(myCoursesWithProgress);
  const featuredCourses = (myCoursesWithProgress?.length > 0 ? myCoursesWithProgress : courses
    ?.slice(0, 4)
    ?.map((course) => ({
      ...course,
      progress: getCourseProgressPercent(userKey, course),
      completedCount: getCompletedLessonsCount(userKey, course),
      averageLessonScore: getAverageLessonScorePercent(userKey, course) ?? 0,
    })))?.slice(0, 4);

  const remainingLessons = Math.max(totalLessons - completedLessons, 0);
  const startedCourses = myCoursesWithProgress?.filter((course) => course.progress > 0).length;
  const performanceItems = [
    {
      label: 'Course progress',
      value: averageProgress,
      helper: 'Average completion across all saved courses.',
    },
    {
      label: 'Quiz score',
      value: averageScore,
      helper: 'Average result from finished lesson tests.',
    },
    {
      label: 'Lesson completion',
      value: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
      helper: 'Finished lessons compared with the total lessons in your workspace.',
    },
  ];

  return (
    <div className="space-y-6 lg:space-y-7">
      <section className="grid gap-6 2xl:grid-cols-[minmax(0,1.35fr)_360px]">
        <article className="surface-card-strong overflow-hidden p-0">
          <div className="grid gap-0 xl:grid-cols-[minmax(0,1.2fr)_340px]">
            <div className="p-6 sm:p-8">
              <h2 className="section-heading mt-5">Welcome back, {user?.name ?? 'Student'}</h2>
              <p className="section-copy mt-4 max-w-3xl">
                A cleaner dashboard for documentation lessons, quizzes, and your next best action without extra clutter.
              </p>

              {focusCourse ? (
                <div className="mt-8 rounded-4xl border border-slate-200/80 bg-slate-50/85 p-5 dark:border-slate-800/80 dark:bg-slate-950/55 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="pill-badge">{focusCourse.category}</span>
                    <span className="pill-badge">{focusCourse.lessons.length} lessons</span>
                    <span className="pill-badge">{focusCourse.duration}</span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-3xl">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                        Current focus
                      </p>
                      <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-[2rem]">
                        {focusCourse.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                        {focusCourse.description}
                      </p>
                    </div>
                    {/* <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-blue-600">
                      <Target size={18} />
                    </span> */}
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-[1.45rem] border border-slate-200/80 bg-white/85 p-4 dark:border-slate-800/80 dark:bg-slate-900/70">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Progress</p>
                      <p className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">{focusCourse.progress}%</p>
                    </div>
                    <div className="rounded-[1.45rem] border border-slate-200/80 bg-white/85 p-4 dark:border-slate-800/80 dark:bg-slate-900/70">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Completed</p>
                      <p className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">
                        {focusCourse.completedCount}/{focusCourse.lessons.length}
                      </p>
                    </div>
                    <div className="rounded-[1.45rem] border border-slate-200/80 bg-white/85 p-4 dark:border-slate-800/80 dark:bg-slate-900/70">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Quiz average</p>
                      <p className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">
                        {Math.round(focusCourse.averageLessonScore)}%
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                    <div className="h-full rounded-full bg-linear-to-r from-blue-600 to-cyan-500" style={{ width: `${focusCourse.progress}%` }} />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link className="button-primary" to={`/courses/${focusCourse.id}/lessons/${focusCourse.lessons[0].id}`}>
                      Continue lesson <PlayCircle size={16} />
                    </Link>
                    <Link className="button-secondary" to={`/courses/${focusCourse.id}`}>
                      Open course <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mt-8 rounded-4xl border border-dashed border-slate-300/80 bg-slate-50/70 p-6 dark:border-slate-700/80 dark:bg-slate-950/50 sm:p-7">
                  <h3 className="text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">No saved courses yet</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    Add courses to your workspace to unlock progress tracking, lesson continuation, and quiz insights here.
                  </p>
                  <Link className="button-primary mt-6" to="/courses">
                    Explore courses
                  </Link>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200/70 bg-slate-50/75 p-6 dark:border-slate-800/80 dark:bg-slate-950/55 sm:p-7 xl:border-l xl:border-t-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Workspace health
              </p>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">
                Keep momentum stable
              </h3>

              <div className="mt-6 space-y-4">
                <ProgressRing
                  value={averageProgress}
                  label="Average progress"
                  helper="Your overall completion level across saved courses."
                />

                <div className="rounded-[1.8rem] border border-slate-200/80 bg-white/78 p-5 dark:border-slate-800/80 dark:bg-slate-950/55">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">Lessons remaining</p>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-blue-600">
                      <Clock3 size={17} />
                    </span>
                  </div>
                  <p className="mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-slate-50">
  {Number.isFinite(remainingLessons) ? remainingLessons : 0}
</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    Finish lessons step by step instead of adding too many courses at once.
                  </p>
                </div>


              </div>
            </div>
          </div>
        </article>

        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-1">
          <MetricCard
            icon={<BookOpen size={19} />}
            label="Saved courses"
            value={myCourses?.length}
            helper="The number of courses currently in your personal workspace."
          />
          <MetricCard
            icon={<CircleCheckBig size={19} />}
            label="Completed lessons"
            value={completedLessons}
            helper="Lessons where reading and the quiz were fully completed."
          />
          <MetricCard
            icon={<ChartNoAxesColumn size={19} />}
            label="Started courses"
            value={startedCourses}
            helper="Courses where you already made progress and can continue right away."
          />
          <MetricCard
            icon={<Trophy size={19} />}
            label="Average score"
            value={`${averageScore}%`}
            helper="Your current average result across completed lesson tests."
          />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_360px]">
        <article className="surface-card p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Course list
              </p>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-[2rem]">
                Continue from your active workspace
              </h3>
            </div>
            <Link className="button-secondary" to="/my-courses">
              View all courses
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {featuredCourses?.length > 0 ? featuredCourses?.map((course, index) => (
              <article
                key={course.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="grid gap-4 lg:grid-cols-[48px_minmax(0,1fr)_auto] lg:items-center">
                  <div className="flex lg:justify-center">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 dark:bg-slate-800">
                        {course.category}
                      </span>
                      <span>{course.lessons?.length} lessons</span>
                      <span>•</span>
                      <span>{course.duration}</span>
                    </div>

                    <h4 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                      {course.title}
                    </h4>

                    <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                      {course.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <span>Progress: <span className="font-medium text-slate-900 dark:text-slate-100">{course.progress}%</span></span>
                      <span>Completed: <span className="font-medium text-slate-900 dark:text-slate-100">{course.completedCount}/{course.lessons?.length}</span></span>
                      <span>Quiz: <span className="font-medium text-slate-900 dark:text-slate-100">{Math.round(course.averageLessonScore)}%</span></span>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-slate-900 dark:bg-slate-100"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 lg:flex-col">
                    <Link
                      className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                      to={`/courses/${course.id}/lessons/${course.lessons?.[0]?.id}`}
                    >
                      Continue
                    </Link>
                    <Link
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
                      to={`/courses/${course.id}`}
                    >
                      Open
                    </Link>
                  </div>
                </div>
              </article>
            )) : null}
          </div>
        </article>

        <div className="space-y-6">
          <article className="surface-card p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Performance
            </p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">
              Learning health
            </h3>

            <div className="mt-6 space-y-5">
              {performanceItems.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">{item.label}</p>
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{item.value}%</span>
                  </div>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                    <div className="h-full rounded-full bg-linear-to-r from-blue-600 to-cyan-500" style={{ width: `${item.value}%` }} />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.helper}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="surface-card p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Recommended flow
            </p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">
              Keep the dashboard useful
            </h3>

            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-200/80 p-4 dark:border-slate-800/80">
                <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">1. Continue one course first</p>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {focusCourse ? `The best next lesson is inside ${focusCourse.title}.` : 'Start by saving one course into your workspace.'}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200/80 p-4 dark:border-slate-800/80">
                <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">2. Protect test quality</p>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Your current lesson test average is {averageScore}%. Revisit lessons with weak scores before adding more topics.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800/80">
                <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">3. Expand after consistency</p>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  You currently have {myCourses?.length} saved course{myCourses?.length === 1 ? '' : 's'}. Keep the list focused and grow it gradually.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
