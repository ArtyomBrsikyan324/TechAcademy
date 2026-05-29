import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CourseCard } from '../components/course/CourseCard';
import { useCourses } from '../context/CourseContext';

const difficultyOptions = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];


export function CoursesPage() {
  const { categories, courses, error, isLoading } = useCourses();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All Levels');
  const [sortBy] = useState('popular');

const visibleCourses = useMemo(() => {
  const safeCourses = Array.isArray(courses) ? courses : [];

  const normalizedSearch = searchText.toLowerCase().trim();

  const filteredCourses = safeCourses.filter((course) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      course.title.toLowerCase().includes(normalizedSearch) ||
      course.description.toLowerCase().includes(normalizedSearch) ||
      course.topics?.some((topic) =>
        topic.toLowerCase().includes(normalizedSearch)
      );

    const matchesCategory =
      selectedCategory === 'All Categories' ||
      course.category === selectedCategory;

    const matchesDifficulty =
      selectedDifficulty === 'All Levels' ||
      course.difficulty === selectedDifficulty;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesDifficulty
    );
  });

  return [...filteredCourses].sort(
    (firstCourse, secondCourse) => {
      switch (sortBy) {
        case 'lessons':
          return (
            (secondCourse.lessons?.length || 0) -
            (firstCourse.lessons?.length || 0)
          );

        case 'alphabetical':
          return firstCourse.title.localeCompare(
            secondCourse.title
          );

        default:
          return (
            (secondCourse.students || 0) -
            (firstCourse.students || 0)
          );
      }
    }
  );
}, [
  courses,
  searchText,
  selectedCategory,
  selectedDifficulty,
  sortBy,
]);
  return (
    <section className="page-container py-6 sm:py-10">
      <div className="surface-card p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-blue-600 dark:text-white">
            <SlidersHorizontal size={18} />
          </span>
          <div>
            <h2 className="text-xl font-black tracking-tight">Filter and search</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Find a course by title, topic, category, or difficulty.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-4">
          <label className="field-label xl:col-span-2">
            <span className="inline-flex items-center gap-2">
              <Search size={16} /> Search courses
            </span>
            <input
              className="field-input"
              placeholder="Search by title, description, or topic"
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </label>

          <label className="field-label">
            <span>Category</span>
            <select className="field-input" value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
              {(categories || []).map((categoryName) => (
                <option key={categoryName} value={categoryName}>
                  {categoryName}
                </option>
              ))}
            </select>
          </label>

          <label className="field-label">
            <span>Difficulty</span>
            <select className="field-input" value={selectedDifficulty} onChange={(event) => setSelectedDifficulty(event.target.value)}>
              {difficultyOptions.map((difficultyName) => (
                <option key={difficultyName} value={difficultyName}>
                  {difficultyName}
                </option>
              ))}
            </select>
          </label>
        </div>

      </div>

      {isLoading ? (
        <div className="surface-card mt-8 p-8 text-center">Loading courses...</div>
      ) : error ? (
        <div className="mt-8 rounded-[1.75rem] border border-rose-200 bg-rose-50 p-8 text-center text-rose-700 shadow-soft dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300">
          {error}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}
