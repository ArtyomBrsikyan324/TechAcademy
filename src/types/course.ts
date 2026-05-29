export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type LessonKind = 'reading' | 'quiz';

export interface Instructor {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  bio: string;
}

export interface LessonQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface LessonSection {
  heading: string;
  content: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: LessonKind;
  isPreview?: boolean;
  completed?: boolean;
  summary: string;
  sections: LessonSection[];
  questions: LessonQuestion[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: Instructor;
  // rating: number;
  reviewsCount: number;
  students: number;
  duration: string;
  difficulty: CourseLevel;
  image: string;
  category: string;
  topics: string[];
  requirements: string[];
  whatYouWillLearn: string[];
  lessons: Lesson[];
}
