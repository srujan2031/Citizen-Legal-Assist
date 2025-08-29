import React, { useState, useCallback, useEffect } from 'react';
import type { Answer, Theme } from './types';
import { askLegalQuestion } from './services/geminiService';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorAlert from './components/ErrorAlert';
import Welcome from './components/Welcome';
import SearchHistory from './components/SearchHistory';
import { XCircleIcon } from './constants';

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const storedTheme = localStorage.getItem('theme');
      return (storedTheme as Theme) || 'system';
    } catch {
      return 'system';
    }
  });

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('legalSearchHistory');
      if (storedHistory) {
        setSearchHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to parse search history from localStorage", error);
      setSearchHistory([]);
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    const isDark =
      theme === 'dark' ||
      (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    try {
        localStorage.setItem('theme', theme);
    } catch (e) {
        console.error("Failed to save theme to localStorage", e);
    }

    // Listener for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (theme === 'system') {
        if (e.matches) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const handleSearch = useCallback(async (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) return;

    setIsLoading(true);
    setError(null);
    setAnswer(null);

    // Update search history
    setSearchHistory(prevHistory => {
        const newHistory = [trimmedQuery, ...prevHistory.filter(q => q !== trimmedQuery)].slice(0, 5); // Keep latest 5 unique
        localStorage.setItem('legalSearchHistory', JSON.stringify(newHistory));
        return newHistory;
    });


    try {
      const result = await askLegalQuestion(trimmedQuery);
      setAnswer(result);
    } catch (err) {
      let errorMessage = 'An unknown error occurred. Please try again.';
      if (err instanceof Error) {
        const lowerCaseMessage = err.message.toLowerCase();

        if (lowerCaseMessage.includes('api key not valid')) {
            errorMessage = 'There is an issue with the application’s configuration (Invalid API Key). Please contact the site administrator.';
        } else if (lowerCaseMessage.includes('429') || lowerCaseMessage.includes('resource has been exhausted')) {
            errorMessage = 'The service is currently experiencing high traffic and the request was rate-limited. Please try again in a few moments.';
        } else if (err.message.startsWith('CONTENT_BLOCKED')) {
            errorMessage = 'Your question could not be processed due to content safety filters. Please try rephrasing your query.';
        } else {
            // Keep a user-friendly but less specific message for other errors
            errorMessage = 'Failed to get a response from the legal assistant. There might be a network issue or the model was unable to answer.';
        }
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleClear = useCallback(() => {
    setQuery('');
    setAnswer(null);
    setError(null);
  }, []);

  const handleHistorySearch = useCallback((historyQuery: string) => {
    setQuery(historyQuery);
    handleSearch(historyQuery);
  }, [handleSearch]);

  const handleClearHistory = useCallback(() => {
    setSearchHistory([]);
    localStorage.removeItem('legalSearchHistory');
  }, []);


  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200 transition-colors duration-300">
      <Header theme={theme} setTheme={setTheme} />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          <SearchHistory 
            history={searchHistory}
            onSearch={handleHistorySearch}
            onClear={handleClearHistory}
          />

          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorAlert message={error} />}
            {answer && <ResultsDisplay answer={answer} />}
            
            {(answer || error) && !isLoading && (
              <div className="mt-6 text-center">
                <button
                  onClick={handleClear}
                  className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-semibold rounded-full shadow-sm text-white bg-slate-600 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
                >
                  <XCircleIcon className="h-5 w-5 mr-2" />
                  Clear Search
                </button>
              </div>
            )}
            
            {!isLoading && !error && !answer && <Welcome />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;