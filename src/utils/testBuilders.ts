import type { Course } from '../types/course';
import type { TestItem } from '../types/test';

export function buildTestsFromCourses(courses: Course[]): TestItem[] {
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({
      id: `${course.id}-${lesson.id}-test`,
      title: `${lesson.title} Test`,
      courseId: course.id,
      lessonId: lesson.id,
      durationMinutes: Math.max(10, lesson.questions.length),
      attempts: 3,
      questions: lesson.questions,
    }))
  );
}

export function getTestByIdFromCourses(courses: Course[], testId: string) {
  return buildTestsFromCourses(courses).find((test) => test.id === testId);
}
