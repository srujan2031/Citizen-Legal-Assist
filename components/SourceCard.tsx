import React from 'react';
import type { Source } from '../types';
import { LinkIcon, GovBuildingIcon, UniversityIcon, BookOpenIcon, GlobeAltIcon } from '../constants';

interface SourceCardProps {
  source: Source;
  index: number;
}

const SourceCard: React.FC<SourceCardProps> = ({ source, index }) => {

  const getSourceMetadata = (hostname: string) => {
    if (hostname.endsWith('.gov')) {
      return {
        label: 'Government Source',
        Icon: GovBuildingIcon,
        bgColor: 'bg-indigo-100 dark:bg-indigo-900/50',
        textColor: 'text-indigo-800 dark:text-indigo-300',
        iconColor: 'text-indigo-600 dark:text-indigo-400',
      };
    }
    if (hostname.endsWith('.edu')) {
      return {
        label: 'Educational Source',
        Icon: UniversityIcon,
        bgColor: 'bg-green-100 dark:bg-green-900/50',
        textColor: 'text-green-800 dark:text-green-300',
        iconColor: 'text-green-600 dark:text-green-400',
      };
    }
    return {
      label: 'General Source',
      Icon: BookOpenIcon,
      bgColor: 'bg-slate-100 dark:bg-slate-700',
      textColor: 'text-slate-800 dark:text-slate-300',
      iconColor: 'text-slate-600 dark:text-slate-400',
    };
  };

  const metadata = getSourceMetadata(source.citation);

  return (
    <div className="border border-slate-200 bg-slate-50/50 rounded-lg p-4 transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-800/50">
      <div className="flex justify-between items-start gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span className="flex-shrink-0 bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300 font-bold text-sm rounded-full h-6 w-6 flex items-center justify-center mt-0.5">
            {index + 1}
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100" title={source.title}>{source.title}</h3>
            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400 my-2">
              <GlobeAltIcon className="h-4 w-4 mr-1.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
              <span className="font-medium truncate" title={source.citation}>{source.citation}</span>
            </div>
          </div>
        </div>
        <div
            className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold ${metadata.bgColor} ${metadata.textColor} flex-shrink-0`}
            title={metadata.label}
        >
            <metadata.Icon className={`h-4 w-4 ${metadata.iconColor}`} />
            <span>{metadata.label}</span>
        </div>
      </div>
      
      {source.snippet && (
        <blockquote className="mt-2 ml-9 p-3 bg-white border-l-4 border-slate-300 text-sm text-slate-700 rounded-r-md dark:bg-slate-900/50 dark:border-slate-600 dark:text-slate-300">
          <p className="italic">"...{source.snippet}..."</p>
        </blockquote>
      )}

      <div className="mt-4 ml-9">
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm font-bold text-blue-700 bg-blue-100/50 hover:bg-blue-100 rounded-full px-4 py-1.5 transition-all duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:text-blue-300 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:focus:ring-blue-400"
        >
          <LinkIcon className="h-4 w-4 mr-2"/>
          View Source
        </a>
      </div>
    </div>
  );
};

export default SourceCard;