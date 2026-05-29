import {
  ArrowRight,
  BookOpenText,
  Code,
  Database,
  Globe,
  Shield,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CourseCard } from '../components/course/CourseCard';
import { useCourses } from '../context/CourseContext';
import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';

const featureItems = [
  {
    icon: <Code size={20} />,
    title: 'Practical learning paths',
    description:
      'Start with web, programming, databases, or backend topics and learn step by step.',
  },
  {
    icon: <Database size={20} />,
    title: 'Structured reading',
    description:
      'Every course is organized like clean documentation so students can learn carefully and revisit sections.',
  },
{
  icon: <Globe size={20} />,
  title: 'Free text lessons',
  description:
    'Focused explanations, structured reading blocks, and lesson-end quizzes for effective learning.',
},
  {
    icon: <Shield size={20} />,
    title: 'Saved progress',
    description:
      'Keep your course list, lesson scores, and progress connected to your account.',
  },
];

export function HomePage() {
  const { courses, isLoading } = useCourses();

  const [studentsCount, setStudentsCount] = useState(0);

  useEffect(() => {
    async function fetchStudentsCount() {
      try {
        const users = await apiRequest<any[]>('/users');

        setStudentsCount(users.length);
      } catch (error) {
        console.error('Failed to load students count:', error);
      }
    }

    fetchStudentsCount();
  }, []);

  return (
    <div className="space-y-12 pb-16 pt-6 sm:space-y-20 sm:pt-8">
      {/* HERO */}
      <section className="page-container">
        <div className="surface-card-strong relative overflow-hidden px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <div className="absolute -left-12 top-0 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl" />
          <div className="absolute -right-10 top-10 h-64 w-64 rounded-full bg-cyan-500/12 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-44 w-44 rounded-full bg-emerald-400/8 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_430px] lg:items-center">
            <div>
              <span className="pill-badge">
                Modern learning platform
              </span>

              <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-5xl lg:text-6xl">
                Learn modern tech skills with cleaner lessons.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                TechAcademy helps students study programming
                through structured text-based courses, focused
                quizzes, progress tracking, and modern learning
                tools.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link className="button-primary" to="/courses">
                  Browse Courses <ArrowRight size={16} />
                </Link>

                <Link
                  className="button-secondary"
                  to="/dashboard"
                >
                  Open dashboard
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                <span className="pill-badge">
                  Text lessons
                </span>

                <span className="pill-badge">
                  Quiz after each lesson
                </span>

                <span className="pill-badge">
                  Progress tracking
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <article className="gradient-card rounded-[1.75rem] border border-blue-100/70 p-5 dark:border-blue-500/15">
                <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white dark:bg-blue-600">
                  <BookOpenText size={18} />
                </div>

                <h3 className="mt-5 text-xl font-black tracking-tight">
                  Detailed study mode
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Lessons are made for reading carefully, not
                  skipping through slides.
                </p>
              </article>

              <article className="surface-card p-5">
                <div className="inline-flex rounded-2xl bg-blue-50 p-3 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                  <Trophy size={18} />
                </div>

                <h3 className="mt-5 text-xl font-black tracking-tight">
                  Track test results
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  See lesson completion, progress percentages,
                  and personal quiz scores.
                </p>
              </article>

              <article className="surface-card p-5 sm:col-span-2 lg:col-span-1 xl:col-span-2">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Courses
                    </p>

                    <p className="mt-2 text-3xl font-black tracking-tight">
                      {courses?.length}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Students
                    </p>

                    <p className="mt-2 text-3xl font-black tracking-tight">
                      {studentsCount}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Format
                    </p>

                    <p className="mt-2 text-3xl font-black tracking-tight">
                      Free
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="page-container">
        <div className="grid gap-6 lg:grid-cols-4">
          {featureItems.map((feature) => (
            <article
              key={feature.title}
              className="surface-card group p-6 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white transition group-hover:scale-110 dark:bg-blue-600">
                {feature.icon}
              </div>

              <h3 className="mt-5 text-xl font-black tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section className="page-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">
              Popular learning tracks
            </span>

            <h2 className="section-heading mt-5">
              Featured courses
            </h2>

            <p className="section-copy mt-3 max-w-2xl">
              Explore the newest tech subjects available on
              the platform.
            </p>
          </div>

          <Link className="button-secondary" to="/courses">
            See all courses
          </Link>
        </div>

        {isLoading ? (
          <div className="mt-8 rounded-[1.75rem] border border-slate-200/80 bg-slate-50/80 p-8 text-center shadow-sm dark:border-slate-800/80 dark:bg-slate-950/50">
            Loading courses...
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {courses?.slice(0, 3).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="page-container pb-10">
        <div className="relative overflow-hidden rounded-4xl bg-slate-800 px-8 py-12 text-white dark:bg-slate-950">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <h2 className="text-4xl font-black tracking-tight">
              Start learning today
            </h2>

            <p className="mt-4 max-w-2xl text-slate-300 dark:text-blue-100">
              Join TechAcademy and improve your programming
              skills with structured modern lessons.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="button-primary" to="/courses">
                Get started
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}