import { ArrowRight, BookOpenText, CheckCircle2, Clock3, GraduationCap, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { LessonList } from '../components/course/LessonList';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';
import {
  getAverageLessonScorePercent,
  getCompletedLessonsCount,
  getCourseProgressPercent,
} from '../utils/courseProgress';
import { formatStudentCount } from '../utils/formatters';

export function CourseDetailsPage() {
  const { courseId = '' } = useParams();
  const { getCourseById, enrollCourse, removeCourse, isLoading } = useCourses();
  const { isAuthenticated, user } = useAuth();

  const selectedCourse = getCourseById(courseId);
  const userKey = user?.id ?? user?.email ?? null;
  const enrolled = Boolean(
    selectedCourse &&
    user?.enrolledCourseIds?.includes(selectedCourse.id)
  );

  if (isLoading) {
    return (
      <section className="page-container py-16 sm:py-20">
        <div className="surface-card p-8 text-center">
          <h1 className="text-3xl font-black">Loading course...</h1>
        </div>
      </section>
    );
  }

  if (!selectedCourse) {
    return (
      <section className="page-container py-16 sm:py-20">
        <div className="surface-card p-8 text-center">
          <h1 className="text-3xl font-black">Course not found</h1>
          <Link className="button-primary mt-6" to="/courses">
            Back to courses
          </Link>
        </div>
      </section>
    );
  }

  const course = selectedCourse;
  const courseProgress = isAuthenticated ? getCourseProgressPercent(userKey, course) : 0;
  const completedLessons = isAuthenticated ? getCompletedLessonsCount(userKey, course) : 0;
  const averageScore = isAuthenticated ? getAverageLessonScorePercent(userKey, course) : null;

  async function handleEnrollmentToggle() {
    if (!isAuthenticated) {
      return;
    }

    if (enrolled) {
      await removeCourse(course.id);
      return;
    }

    await enrollCourse(course.id);
  }

  return (
    <section className="page-container py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="space-y-8">
          <div className="surface-card-strong overflow-hidden p-6 sm:p-8">
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px] xl:items-center">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="eyebrow">{course.category}</span>
                  <span className="pill-badge">{course.difficulty}</span>
                  <span className="pill-badge">{course.lessons?.length} lessons</span>
                </div>

                <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-5xl">
                  {course.title}
                </h1>
                <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                  {course.longDescription}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {course.topics.slice(0, 6).map((topic) => (
                    <span key={topic} className="pill-badge">{topic}</span>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[1.8rem] border border-slate-200/80 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-950/60">
                <img className="h-full w-full object-cover" src={course.image} alt={course.title} />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { icon: <Users size={18} />, label: 'Students', value: formatStudentCount(course.students) },
              { icon: <BookOpenText size={18} />, label: 'Lessons', value: String(course.lessons?.length) },
              { icon: <Clock3 size={18} />, label: 'Duration', value: course.duration },
              { icon: <GraduationCap size={18} />, label: 'Format', value: 'Text + quiz' },
            ].map((item) => (
              <article key={item.label} className="surface-card p-5">
                <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white dark:bg-white dark:text-slate-950">{item.icon}</div>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">{item.value}</p>
              </article>
            ))}
          </div>

          {isAuthenticated ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <article className="surface-card gradient-card p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Your progress</p>
                <p className="mt-3 text-4xl font-black tracking-tight">{courseProgress}%</p>
              </article>
              <article className="surface-card p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Completed lessons</p>
                <p className="mt-3 text-4xl font-black tracking-tight">{completedLessons}/{course.lessons?.length}</p>
              </article>
              <article className="surface-card p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Average test result</p>
                <p className="mt-3 text-4xl font-black tracking-tight">{averageScore ?? 0}%</p>
              </article>
            </div>
          ) : (
            <div className="rounded-[1.75rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800 shadow-soft dark:border-amber-800/60 dark:bg-amber-500/10 dark:text-amber-200">
              Login to save this course in My Courses, store lesson progress, and keep your quiz results.
            </div>
          )}

          <div className="grid gap-6 xl:grid-cols-2">
            <article className="surface-card p-6 sm:p-7">
              <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
                <ArrowRight size={18} />
                <span className="text-sm font-semibold uppercase tracking-[0.18em]">What you will learn</span>
              </div>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {course.whatYouWillLearn.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="surface-card p-6 sm:p-7">
              <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
                <ArrowRight size={18} />
                <span className="text-sm font-semibold uppercase tracking-[0.18em]">Requirements</span>
              </div>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {course.requirements.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <LessonList course={course} userKey={userKey} />
        </div>

        <aside>
          <article className="surface-card sticky top-24 p-6">
            <div className="gradient-card rounded-[1.6rem] border border-blue-100/70 p-5 dark:border-blue-500/10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-shadow-black dark:text-slate-400">Course format</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Documentation lessons, clear explanations, and a test at the end of every lesson.
              </p>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">{course.description}</p>



            {isAuthenticated ? (
              <>
                <button
                  className="button-primary mt-6 w-full"
                  type="button"
                  onClick={() => {
                    void handleEnrollmentToggle();
                  }}
                >
                  {enrolled ? 'Remove from My Courses' : 'Add to My Courses'}
                </button>
                {course.lessons?.length ? (
                  <Link
                    className="button-secondary mt-3 w-full"
                    to={`/courses/${course.id}/lessons/${course.lessons[0].id}`}
                  >
                    Continue with first lesson
                  </Link>
                ) : (
                  <button className="button-secondary mt-3 w-full" disabled>
                    No lessons available
                  </button>
                )}
              </>
            ) : (
              <Link className="button-primary mt-6 w-full" to="/login">
                Login to save in My Courses
              </Link>
            )}
          </article>
        </aside>
      </div>
    </section>
  );
}
