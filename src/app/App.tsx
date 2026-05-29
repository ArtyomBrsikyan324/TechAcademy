import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from '../components/layout/SiteLayout';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ProtectedRoute } from '../components/auth/ProtectedRoute';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignUpPage } from '../pages/SignUpPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { CoursesPage } from '../pages/CoursesPage';
import { CourseDetailsPage } from '../pages/CourseDetailsPage';
import { LessonPlayerPage } from '../pages/LessonPlayerPage';
import { DashboardHomePage } from '../pages/DashboardHomePage';
import { DashboardTestsPage } from '../pages/DashboardTestsPage';
import { TestRunnerPage } from '../pages/TestRunnerPage';
import { AboutPage } from '../pages/AboutPage';
import { MyCoursesPage } from '../pages/MyCoursesPage';
import { TermsPage } from '../pages/TermsPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { SettingsPage } from '../pages/SettingsPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
       

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="settings" element={<SettingsPage />} />
          <Route path="my-courses" element={<MyCoursesPage />} />
          <Route index element={<DashboardHomePage />} />
          <Route path="tests" element={<DashboardTestsPage />} />
          <Route path="tests/:testId" element={<TestRunnerPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:courseId" element={<CourseDetailsPage />} />
        </Route>
      </Route>

      <Route path="courses/:courseId/lessons/:lessonId" element={<LessonPlayerPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
