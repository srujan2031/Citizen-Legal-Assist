import React, { useState, useCallback } from 'react';
import type { Answer } from '../types';
import SourceCard from './SourceCard';
import { BookOpenIcon, ThumbUpIcon, ThumbDownIcon } from '../constants';

interface ResultsDisplayProps {
  answer: Answer;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ answer }) => {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  const handleFeedback = useCallback((helpful: boolean) => {
    console.log(`User feedback recorded: ${helpful ? 'Helpful' : 'Not Helpful'}`);
    // In a real application, this feedback would be sent to a logging or analytics service.
    setFeedbackSubmitted(true);
  }, []);

  return (
    <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-lg shadow-md animate-fade-in">
      <section>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Summary</h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
          {answer.summary}
        </p>

        {/* Feedback Section */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
          {feedbackSubmitted ? (
            <p className="text-center text-sm text-slate-600 dark:text-slate-400 font-medium italic">
              Thank you for your feedback!
            </p>
          ) : (
            <div className="flex items-center justify-center gap-4">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Was this answer helpful?</p>
              <button
                onClick={() => handleFeedback(true)}
                className="p-2 rounded-full text-slate-500 hover:bg-green-100 hover:text-green-700 dark:text-slate-400 dark:hover:bg-green-900/20 dark:hover:text-green-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                aria-label="Helpful"
              >
                <ThumbUpIcon className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleFeedback(false)}
                className="p-2 rounded-full text-slate-500 hover:bg-red-100 hover:text-red-700 dark:text-slate-400 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                aria-label="Not helpful"
              >
                <ThumbDownIcon className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="border-t dark:border-slate-700 my-8"></div>

      <section>
        <div className="flex items-center mb-4">
          <BookOpenIcon className="h-6 w-6 text-blue-700 dark:text-blue-500" />
          <h2 className="ml-2 text-2xl font-bold text-slate-900 dark:text-white">Cited Sources</h2>
        </div>
        <div className="space-y-4">
          {answer.sources.map((source, index) => (
            <SourceCard key={index} source={source} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ResultsDisplay;