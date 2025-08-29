
import React from 'react';
import { ScaleIcon } from '../constants';

const Welcome: React.FC = () => {
  return (
    <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md">
      <ScaleIcon className="h-16 w-16 mx-auto text-blue-700 dark:text-blue-500" />
      <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Welcome to Citizen Legal Assist</h2>
      <p className="mt-2 max-w-2xl mx-auto text-slate-600 dark:text-slate-300">
        Ask a question about United States law in plain language. Our AI assistant will provide a summarized answer based on public legal documents and include citations for your reference.
      </p>
      <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">
        <p className="font-semibold">Examples:</p>
        <ul className="mt-1 space-y-1">
            <li>"What are the requirements for copyright fair use?"</li>
            <li>"Explain the lemon law for new cars."</li>
            <li>"What is the difference between a felony and a misdemeanor?"</li>
        </ul>
      </div>
      <p className="mt-8 text-xs text-slate-400 dark:text-slate-500">
        Disclaimer: This tool is for informational purposes only and does not constitute legal advice. Please consult with a qualified attorney for advice on your specific situation.
      </p>
    </div>
  );
};

export default Welcome;