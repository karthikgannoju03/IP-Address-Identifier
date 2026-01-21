import React from 'react';
import { Clock, X } from 'lucide-react';
import { RecentIP } from '../types';
import { motion } from 'framer-motion';

interface RecentSearchesProps {
  recentIPs: RecentIP[];
  onSelect: (ip: string) => void;
  onClear: () => void;
}

const RecentSearches: React.FC<RecentSearchesProps> = ({ recentIPs, onSelect, onClear }) => {
  if (recentIPs.length === 0) return null;

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <motion.div
      className="mb-8 max-w-3xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
            <Clock size={16} className="mr-1.5" />
            Recent Searches
          </h3>
          <button
            onClick={onClear}
            className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            Clear History
          </button>
        </div>
        
        <div className="space-y-2">
          {recentIPs.map((item) => (
            <motion.button
              key={`${item.ip}-${item.timestamp}`}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center justify-between"
              onClick={() => onSelect(item.ip)}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.1 }}
            >
              <div className="flex items-center">
                <span className="font-medium text-gray-800 dark:text-gray-200">{item.ip}</span>
                {item.country && (
                  <span className="ml-2 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded">
                    {item.country}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {formatTimestamp(item.timestamp)}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default RecentSearches;