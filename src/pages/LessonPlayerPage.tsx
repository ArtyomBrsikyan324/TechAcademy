import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpenText, CheckCircle2, CircleDot, LockKeyhole, ChartNoAxesCombined } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import {
  getLessonProgress,
  getLessonProgressPercent,
  upsertLessonProgress,
} from '../utils/courseProgress';

export function LessonPlayerPage() {
  const { courseId = '', lessonId = '' } = useParams();
  const { isAuthenticated, user } = useAuth();
  const { getCourseById, isLoading } = useCourses();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [readingCompleted, setReadingCompleted] = useState(false);
  const [showAnswerWarning, setShowAnswerWarning] = useState(false);
  const quizSectionRef = useRef<HTMLElement | null>(null);

  const selectedCourse = useMemo(() => getCourseById(courseId), [courseId, getCourseById]);
  const selectedLesson = useMemo(
    () => selectedCourse?.lessons.find((lesson) => lesson.id === lessonId),
    [selectedCourse, lessonId],
  );
  const userKey = user?.id ?? user?.email ?? null;
  const savedProgress = useMemo(
    () => getLessonProgress(userKey, courseId, lessonId),
    [courseId, lessonId, userKey],
  );

  useEffect(() => {
    if (!selectedLesson) {
      return;
    }

    const restoredAnswers = savedProgress?.selectedAnswers ?? {};
    setSelectedAnswers(restoredAnswers);
    setIsFinished(savedProgress?.quizCompleted ?? false);
    setReadingCompleted(savedProgress?.readingCompleted ?? false);
    setShowAnswerWarning(false);

    const firstUnansweredIndex = selectedLesson.questions.findIndex(
      (question) => restoredAnswers[question.id] === undefined,
    );

    setCurrentQuestionIndex(firstUnansweredIndex === -1 ? 0 : firstUnansweredIndex);
  }, [savedProgress, selectedLesson]);

  if (isLoading) {
    return (
      <section className="page-container py-16 sm:py-20">
        <div className="surface-card p-8 text-center">
          <h1 className="text-3xl font-black">Loading lesson...</h1>
        </div>
      </section>
    );
  }

  if (!selectedCourse || !selectedLesson) {
    return (
      <section className="page-container py-16 sm:py-20">
        <div className="surface-card p-8 text-center">
          <h1 className="text-3xl font-black">Lesson not found</h1>
          <Link className="button-primary mt-6" to="/courses">
            Back to courses
          </Link>
        </div>
      </section>
    );
  }

  const course = selectedCourse;
  const lesson = selectedLesson;
  const activeQuestion = lesson.questions[currentQuestionIndex];
  const hasSelectedAnswer = selectedAnswers[activeQuestion.id] !== undefined;

  const score = lesson.questions.reduce((totalCorrectAnswers, question) => {
    return selectedAnswers[question.id] === question.correctAnswerIndex ? totalCorrectAnswers + 1 : totalCorrectAnswers;
  }, 0);

  const scorePercent = lesson.questions.length > 0
    ? Math.round((score / lesson.questions.length) * 100)
    : 0;

  const liveProgressPercent = getLessonProgressPercent({
    readingCompleted,
    selectedAnswers,
    answeredQuestionCount: Object.keys(selectedAnswers).length,
    totalQuestions: lesson.questions.length,
    quizCompleted: isFinished,
    score: isFinished ? score : null,
    scorePercent: isFinished ? scorePercent : null,
    updatedAt: new Date().toISOString(),
  });

  function saveProgress(
    nextValues: {
      readingCompleted?: boolean;
      nextAnswers?: Record<string, number>;
      quizCompleted?: boolean;
      score?: number | null;
      scorePercent?: number | null;
    } = {},
  ) {
    if (!isAuthenticated) {
      return;
    }

    const nextAnswers = nextValues.nextAnswers ?? selectedAnswers;
    const nextQuizCompleted = nextValues.quizCompleted ?? isFinished;
    const nextReadingCompleted = nextValues.readingCompleted ?? readingCompleted;

    upsertLessonProgress(userKey, course.id, lesson.id, {
      readingCompleted: nextReadingCompleted,
      selectedAnswers: nextAnswers,
      answeredQuestionCount: Object.keys(nextAnswers).length,
      totalQuestions: lesson.questions.length,
      quizCompleted: nextQuizCompleted,
      score: nextQuizCompleted ? (nextValues.score ?? score) : null,
      scorePercent: nextQuizCompleted ? (nextValues.scorePercent ?? scorePercent) : null,
      updatedAt: new Date().toISOString(),
    });
  }

  function completeReadingAndOpenTest() {
    if (!readingCompleted) {
      setReadingCompleted(true);
      saveProgress({ readingCompleted: true });
    }

    window.requestAnimationFrame(() => {
      quizSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  return (
    <section className="page-container py-8 sm:py-10">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-8">
          <div className="surface-card-strong overflow-hidden p-6 sm:p-8">
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              to={`/courses/${course.id}`}
            >
              <ArrowLeft size={16} /> Back to course details
            </Link>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="eyebrow">Documentation lesson</span>
              <span className="pill-badge">{lesson.duration}</span>
              <span className="pill-badge">{lesson.questions.length} quiz questions</span>
            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-5xl">
              {lesson.title}
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">{lesson.summary}</p>

            {!isAuthenticated ? (
              <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800 dark:border-amber-800/60 dark:bg-amber-500/10 dark:text-amber-200">
                You can read this lesson now, but login to save your own progress and test results.
              </div>
            ) : null}
          </div>

          <article className="surface-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800/80">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                  Step 1 — Read the lesson
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Study each section first. When you feel ready, unlock the quiz below.
                </p>
              </div>
              <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
                Lesson progress: {liveProgressPercent}%
              </div>
            </div>

            <div className="mt-8 space-y-8">
              {lesson.sections.map((section, index) => (
                <section
                  key={section.heading}
                  className="rounded-[1.6rem] border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-800/80 dark:bg-slate-950/50 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                      {index + 1}
                    </span>
                    <h2 className="text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
                    {section.content}
                  </p>
                </section>
              ))}
            </div>
          </article>

          <section className="surface-card p-6 sm:p-8" ref={quizSectionRef}>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800/80">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                  Step 2 — Lesson test
                </p>
                <h2 className="mt-3 text-2xl font-black tracking-tight">Check your understanding</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Answer each question and save your result for this lesson.
                </p>
              </div>
              <div className="pill-badge">
                Question {Math.min(currentQuestionIndex + 1, lesson.questions.length)} / {lesson.questions.length}
              </div>
            </div>

            {!readingCompleted ? (
              <div className="mt-8 rounded-[1.6rem] border border-dashed border-slate-300 bg-slate-50/60 px-5 py-8 text-center dark:border-slate-700 dark:bg-slate-950/50">
                <LockKeyhole size={22} className="mx-auto text-slate-400" />
                <p className="mt-4 text-lg font-bold text-slate-950 dark:text-slate-50">Quiz unlocks after reading</p>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Read the lesson above, then press <span className="font-semibold">Start test</span> to begin.
                </p>
                <button className="button-primary mt-5" type="button" onClick={completeReadingAndOpenTest}>
                  Start test
                </button>
              </div>
            ) : isFinished ? (
              <div className="mt-8 rounded-[1.6rem] border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 size={22} />
                  <p className="text-lg font-bold">Lesson completed</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-emerald-700 dark:text-emerald-300">
                  Your result for this lesson is <span className="font-bold">{scorePercent}%</span>. The lesson progress
                  is saved as <span className="font-bold">100%</span> for your account.
                </p>
                <button
                  className="button-primary mt-5"
                  type="button"
                  onClick={() => {
                    setCurrentQuestionIndex(0);
                    setSelectedAnswers({});
                    setIsFinished(false);
                    setShowAnswerWarning(false);
                    saveProgress({
                      nextAnswers: {},
                      quizCompleted: false,
                      score: null,
                      scorePercent: null,
                    });
                  }}
                >
                  Retry test
                </button>
              </div>
            ) : (
              <>
                <div className="mt-8 rounded-[1.6rem] border border-slate-200/80 bg-slate-50/60 p-5 dark:border-slate-800/80 dark:bg-slate-950/50 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                      <CircleDot size={18} />
                    </span>
                    <h3 className="text-xl font-black tracking-tight text-slate-950 dark:text-slate-50">
                      {activeQuestion.question}
                    </h3>
                  </div>

                  <div className="mt-6 space-y-3">
                    {activeQuestion.options.map((option, optionIndex) => (
                      <label
                        className="flex cursor-pointer items-center gap-3 rounded-[1.2rem] border border-slate-200/80 bg-white px-4 py-3 transition hover:border-blue-500 hover:bg-blue-50/50 dark:border-slate-800/80 dark:bg-slate-900 dark:hover:bg-slate-800"
                        key={option}
                      >
                        <input
                          className="mt-1"
                          type="radio"
                          name={activeQuestion.id}
                          checked={selectedAnswers[activeQuestion.id] === optionIndex}
                          onChange={() => {
                            const nextAnswers = {
                              ...selectedAnswers,
                              [activeQuestion.id]: optionIndex,
                            };
                            setSelectedAnswers(nextAnswers);
                            setShowAnswerWarning(false);
                            saveProgress({ nextAnswers });
                          }}
                        />
                        <span className="text-sm leading-7 text-slate-700 dark:text-slate-200">{option}</span>
                      </label>
                    ))}
                  </div>

                  {showAnswerWarning && !hasSelectedAnswer && (
                    <p className="mt-4 text-sm font-medium text-amber-800">
                      Please select one answer before continuing.
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    className="button-secondary"
                    type="button"
                    disabled={currentQuestionIndex === 0}
                    onClick={() => {
                      setShowAnswerWarning(false);
                      setCurrentQuestionIndex((currentIndex) => currentIndex - 1);
                    }}
                  >
                    Previous
                  </button>

                  {currentQuestionIndex < lesson.questions.length - 1 ? (
                    <button
                      className="button-primary"
                      type="button"
                      onClick={() => {
                        if (!hasSelectedAnswer) {
                          setShowAnswerWarning(true);
                          return;
                        }

                        setShowAnswerWarning(false);
                        setCurrentQuestionIndex((currentIndex) => currentIndex + 1);
                      }}
                    >
                      Next question
                    </button>
                  ) : (
                    <button
                      className="button-primary"
                      type="button"
                      onClick={() => {
                        if (!hasSelectedAnswer) {
                          setShowAnswerWarning(true);
                          return;
                        }

                        setShowAnswerWarning(false);
                        setIsFinished(true);
                        saveProgress({
                          quizCompleted: true,
                          score,
                          scorePercent,
                        });
                      }}
                    >
                      Submit test
                    </button>
                  )}
                </div>
              </>
            )}
          </section>
        </div>

        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <article className="surface-card p-5">
            <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
              <BookOpenText size={18} />
              <span className="text-sm font-semibold uppercase tracking-[0.18em]">Lesson summary</span>
            </div>
            <p className="mt-4 text-lg font-bold text-slate-950 dark:text-slate-50">{lesson.title}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{lesson.summary}</p>
          </article>

          <article className="surface-card gradient-card p-5">
            <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
              <ChartNoAxesCombined size={18} />
              <span className="text-sm font-semibold uppercase tracking-[0.18em]">Progress</span>
            </div>
            <p className="mt-3 text-4xl font-black tracking-tight">{liveProgressPercent}%</p>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Reading and test completion are combined into your lesson progress.
            </p>
          </article>
        </aside>
      </div>
    </section>
  );
}