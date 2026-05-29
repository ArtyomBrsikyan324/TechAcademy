import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { apiRequest } from '../lib/api';
import { useAuth } from './AuthContext';
import type { Course } from '../types/course';
import type { AuthUser } from '../types/auth';

type CourseMutationResponse = {
  message: string;
  course: Course;
  user: AuthUser;
};

type CourseContextValue = {
  courses: Course[];
  categories: string[];
  isLoading: boolean;
  error: string | null;
  refreshCourses: () => Promise<void>;
  getCourseById: (courseId: string) => Course | undefined;
  enrollCourse: (courseId: string) => Promise<void>;
  removeCourse: (courseId: string) => Promise<void>;
};

const CourseContext = createContext<CourseContextValue | undefined>(undefined);

export function CourseProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, token, syncUser } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshCourses = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await apiRequest<Course[]>('/courses');

      setCourses(response);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load courses');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCourses();
  }, [refreshCourses]);

  const getCourseById = useCallback((courseId: string) => {
    return courses.find((course) => course.id === courseId);
  }, [courses]);

  const updateCourseInState = useCallback((nextCourse: Course) => {
    setCourses((currentCourses) =>
      currentCourses.map((course) => (course.id === nextCourse.id ? nextCourse : course))
    );
  }, []);

  const enrollCourse = useCallback(async (courseId: string) => {
    if (!isAuthenticated || !token) {
      throw new Error('You need to login first');
    }

    const response = await apiRequest<CourseMutationResponse>(`/courses/${courseId}/enroll`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    updateCourseInState(response.course);
    syncUser(response.user);
  }, [isAuthenticated, syncUser, token, updateCourseInState]);

  const removeCourse = useCallback(async (courseId: string) => {
    if (!isAuthenticated || !token) {
      throw new Error('You need to login first');
    }

    const response = await apiRequest<CourseMutationResponse>(`/courses/${courseId}/enroll`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    updateCourseInState(response.course);
    syncUser(response.user);
  }, [isAuthenticated, syncUser, token, updateCourseInState]);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set((courses || []).map((course) => course.category))
    );
    return ['All Categories', ...uniqueCategories];
  }, [courses]);

  const value = useMemo<CourseContextValue>(
    () => ({
      courses,
      categories,
      isLoading,
      error,
      refreshCourses,
      getCourseById,
      enrollCourse,
      removeCourse,
    }),
    [categories, courses, enrollCourse, error, getCourseById, isLoading, refreshCourses, removeCourse]
  );

  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>;
}

export function useCourses() {
  const context = useContext(CourseContext);

  if (!context) {
    throw new Error('useCourses must be used within CourseProvider');
  }

  return context;
}
