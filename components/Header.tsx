import React from 'react';
import type { Theme } from '../types';
import { ScaleIcon, SunIcon, MoonIcon, ComputerDesktopIcon } from '../constants';

// --- ThemeToggle Component ---
interface ThemeToggleProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, setTheme }) => {
  const options: { name: Theme; icon: React.FC<{ className?: string }> }[] = [
    { name: 'light', icon: SunIcon },
    { name: 'dark', icon: MoonIcon },
    { name: 'system', icon: ComputerDesktopIcon },
  ];

  return (
    <div className="flex items-center p-1 rounded-full bg-slate-200 dark:bg-slate-800">
      {options.map((option) => (
        <button
          key={option.name}
          onClick={() => setTheme(option.name)}
          className={`p-1.5 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            theme === option.name
              ? 'bg-white dark:bg-slate-700'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
          aria-label={`Switch to ${option.name} theme`}
          title={`Switch to ${option.name} theme`}
        >
          <option.icon className="h-5 w-5" />
        </button>
      ))}
    </div>
  );
};


// --- Header Component ---
interface HeaderProps {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const Header: React.FC<HeaderProps> = ({ theme, setTheme }) => {
  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center">
            <ScaleIcon className="h-8 w-8 text-blue-800 dark:text-blue-500" />
            <h1 className="ml-3 text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
              Citizen Legal Assist
            </h1>
        </div>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </header>
  );
};

export default Header;