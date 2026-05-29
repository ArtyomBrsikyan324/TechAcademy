export type UserRole = 'Student' | 'Instructor';

export type AuthUser = {
  id?: string;
  name: string;
  email: string;
  password?: string;
  role?: UserRole;
  enrolledCourseIds?: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type AuthResponse = {
  message?: string;
  token: string;
  user: AuthUser;
};