import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="icon-button relative overflow-hidden"
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle theme"
      title={theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}
    >
      <span className="absolute inset-0 bg-linear-to-br from-blue-500/10 via-transparent to-cyan-400/10 dark:from-blue-500/15 dark:to-cyan-500/10" />
      <span className="relative inline-flex items-center justify-center">
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      </span>
    </button>
  );
}
