export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface TestItem {
  id: string;
  title: string;
  courseId: string;
  lessonId: string;
  durationMinutes: number;
  attempts: number;
  questions: TestQuestion[];
}
