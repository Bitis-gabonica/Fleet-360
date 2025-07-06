import { useTheme } from '../contexts/ThemeContext';

export const useDarkMode = () => {
  const { isDarkMode } = useTheme();

  const styles = {
    container: 'bg-gray-50 dark:bg-gray-900',
    card: 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700',
    textPrimary: 'text-gray-900 dark:text-white',
    textSecondary: 'text-gray-600 dark:text-gray-400',
    border: 'border-gray-200 dark:border-gray-700',
    input: 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white',
  };

  return { isDarkMode, styles };
}; 