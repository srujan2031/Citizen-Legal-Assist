
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-800 rounded-lg shadow-md">
       <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin dark:border-blue-400 dark:border-t-transparent"></div>
       <p className="mt-4 text-slate-600 dark:text-slate-300 font-medium">Analyzing legal documents...</p>
       <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">This may take a moment.</p>
    </div>
  );
};

export default LoadingSpinner;