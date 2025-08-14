import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme} className="px-3 py-2 rounded border">
      {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
    </button>
  );
};

export default ThemeToggle;
