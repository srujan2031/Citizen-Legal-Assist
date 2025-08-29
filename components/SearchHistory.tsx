import React from 'react';
import { ClockIcon, TrashIcon } from '../constants';

interface SearchHistoryProps {
  history: string[];
  onSearch: (query: string) => void;
  onClear: () => void;
}

const SearchHistory: React.FC<SearchHistoryProps> = ({ history, onSearch, onClear }) => {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-400 animate-fade-in">
      <div className="flex items-center font-semibold flex-shrink-0">
        <ClockIcon className="h-4 w-4 mr-1.5 text-slate-500" />
        <span>Recent Searches:</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {history.map((item) => (
          <button
            key={item}
            onClick={() => onSearch(item)}
            className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded-full transition-colors truncate max-w-[200px] dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
            title={item}
          >
            {item}
          </button>
        ))}
         <button
            onClick={onClear}
            className="p-2 text-slate-500 hover:bg-red-100 hover:text-red-600 rounded-full transition-colors flex-shrink-0 dark:text-slate-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
            aria-label="Clear history"
            title="Clear history"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
      </div>
    </div>
  );
};

export default SearchHistory;