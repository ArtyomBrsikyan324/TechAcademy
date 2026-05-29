import type { Course } from '../types/course';

const STORAGE_KEY = 'techacademy-lesson-progress';

export interface LessonProgressRecord {
  readingCompleted: boolean;
  selectedAnswers: Record<string, number>;
  answeredQuestionCount: number;
  totalQuestions: number;
  quizCompleted: boolean;
  score: number | null;
  scorePercent: number | null;
  updatedAt: string;
}

type CourseLessonProgressMap = Record<string, Record<string, LessonProgressRecord>>;

function getScopedStorageKey(userKey?: string | null) {
  return `${STORAGE_KEY}:${userKey?.trim() || 'guest'}`;
}

function readProgressStore(userKey?: string | null): CourseLessonProgressMap {
  if (typeof window === 'undefined') return {};

  try {
    const value = window.localStorage.getItem(getScopedStorageKey(userKey));
    if (!value) return {};

    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed as CourseLessonProgressMap : {};
  } catch {
    return {};
  }
}

function writeProgressStore(userKey: string | null | undefined, value: CourseLessonProgressMap) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getScopedStorageKey(userKey), JSON.stringify(value));
}

export function getLessonProgress(
  userKey: string | null | undefined,
  courseId: string,
  lessonId: string,
) {
  const store = readProgressStore(userKey);
  return store[courseId]?.[lessonId] ?? null;
}

export function upsertLessonProgress(
  userKey: string | null | undefined,
  courseId: string,
  lessonId: string,
  value: Partial<LessonProgressRecord>,
) {
  const store = readProgressStore(userKey);
  const currentValue = store[courseId]?.[lessonId];

  const nextValue: LessonProgressRecord = {
    ...(currentValue ?? {}),
    readingCompleted: value.readingCompleted ?? currentValue?.readingCompleted ?? false,
    selectedAnswers: value.selectedAnswers ?? currentValue?.selectedAnswers ?? {},
    answeredQuestionCount: value.answeredQuestionCount ?? currentValue?.answeredQuestionCount ?? 0,
    totalQuestions: value.totalQuestions ?? currentValue?.totalQuestions ?? 0,
    quizCompleted: value.quizCompleted ?? currentValue?.quizCompleted ?? false,
    score: value.score ?? currentValue?.score ?? null,
    scorePercent: value.scorePercent ?? currentValue?.scorePercent ?? null,
    updatedAt: value.updatedAt ?? new Date().toISOString(),
  };

  const nextStore: CourseLessonProgressMap = {
    ...store,
    [courseId]: {
      ...(store[courseId] ?? {}),
      [lessonId]: nextValue,
    },
  };

  writeProgressStore(userKey, nextStore);
  return nextValue;
}

export function getLessonProgressPercent(progress: LessonProgressRecord | null) {
  if (!progress) return 0;
  if (progress.quizCompleted) return 100;

  const readingPart = progress.readingCompleted ? 30 : 0;
  const quizPart = progress.totalQuestions > 0
    ? Math.round((progress.answeredQuestionCount / progress.totalQuestions) * 70)
    : 0;

  return Math.min(95, readingPart + quizPart);
}

export function getCompletedLessonsCount(userKey: string | null | undefined, course: Course) {
  return course.lessons?.reduce((total, lesson) => {
    const progress = getLessonProgress(userKey, course.id, lesson.id);
    return progress?.quizCompleted ? total + 1 : total;
  }, 0);
}

export function getCourseProgressPercent(userKey: string | null | undefined, course: Course) {
  if (course?.lessons?.length === 0) return 0;

  const totalPercent = course.lessons?.reduce((sum, lesson) => {
    const progress = getLessonProgress(userKey, course.id, lesson.id);
    return sum + getLessonProgressPercent(progress);
  }, 0);

  return Math.round(totalPercent / course.lessons?.length);
}

export function getAverageLessonScorePercent(userKey: string | null | undefined, course: Course) {
  const completedScores = course.lessons
    ?.map((lesson) => getLessonProgress(userKey, course.id, lesson.id)?.scorePercent)
    ?.filter((score): score is number => typeof score === 'number');

  if (completedScores?.length === 0) {
    return null;
  }

  const total = completedScores?.reduce((sum, score) => sum + score, 0);
  return Math.round(total / completedScores?.length);
}
