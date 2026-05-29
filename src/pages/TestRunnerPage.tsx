import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { getTestByIdFromCourses } from '../utils/testBuilders';

export function TestRunnerPage() {
  const { testId = '' } = useParams();
  const { courses } = useCourses();
  const selectedTest = useMemo(() => getTestByIdFromCourses(courses, testId), [courses, testId]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  if (!selectedTest) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-bold">Test not found</h1>
        <Link className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700" to="/dashboard/tests">
          Back to tests
        </Link>
      </div>
    );
  }

  const activeQuestion = selectedTest.questions[currentQuestionIndex];

  const score = selectedTest.questions.reduce((totalCorrectAnswers, question) => {
    return selectedAnswers[question.id] === question.correctAnswerIndex ? totalCorrectAnswers + 1 : totalCorrectAnswers;
  }, 0);

  if (isFinished) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-bold">{selectedTest.title}</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          Your score: {score} / {selectedTest.questions.length}
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Link className="inline-flex rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:text-slate-100" to="/dashboard/tests">
            Back to tests
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-4xl font-bold">{selectedTest.title}</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          Question {currentQuestionIndex + 1} of {selectedTest.questions.length}
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-semibold">{activeQuestion.question}</h2>
        <div className="mt-6 space-y-3">
          {activeQuestion.options.map((option, optionIndex) => (
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 transition hover:border-blue-500 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800" key={option}>
              <input
                type="radio"
                name={activeQuestion.id}
                checked={selectedAnswers[activeQuestion.id] === optionIndex}
                onChange={() =>
                  setSelectedAnswers((currentAnswers) => ({
                    ...currentAnswers,
                    [activeQuestion.id]: optionIndex,
                  }))
                }
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <button
          className="inline-flex rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:text-slate-100"
          type="button"
          disabled={currentQuestionIndex === 0}
          onClick={() => setCurrentQuestionIndex((currentIndex) => currentIndex - 1)}
        >
          Previous
        </button>

        {currentQuestionIndex < selectedTest.questions.length - 1 ? (
          <button
            className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            type="button"
            onClick={() => setCurrentQuestionIndex((currentIndex) => currentIndex + 1)}
          >
            Next
          </button>
        ) : (
          <button className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700" type="button" onClick={() => setIsFinished(true)}>
            Submit test
          </button>
        )}
      </div>
    </div>
  );
}
