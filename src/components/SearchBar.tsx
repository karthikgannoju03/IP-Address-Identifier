import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import Button from './ui/Button';
import { motion } from 'framer-motion';
import { isValidIP } from '../services/ipService';

interface SearchBarProps {
  onSearch: (ip: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSearch = () => {
    if (!inputValue.trim()) {
      setError('Please enter an IP address');
      return;
    }

    if (!isValidIP(inputValue.trim())) {
      setError('Please enter a valid IP address');
      return;
    }

    setError('');
    onSearch(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue('');
    setError('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <motion.div
      className="w-full max-w-3xl mx-auto mb-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative flex items-center">
        <div className="absolute left-3 text-gray-400">
          <Search size={20} />
        </div>
        
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (error) setError('');
          }}
          onKeyDown={handleKeyDown}
          placeholder="Enter an IP address (e.g. 8.8.8.8)"
          className="w-full pl-10 pr-16 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
        />
        
        {inputValue && (
          <button
            onClick={handleClear}
            className="absolute right-[90px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            aria-label="Clear input"
          >
            <X size={18} />
          </button>
        )}
        
        <div className="absolute right-2">
          <Button
            onClick={handleSearch}
            isLoading={isLoading}
            size="sm"
            disabled={isLoading}
          >
            Search
          </Button>
        </div>
      </div>
      
      {error && (
        <motion.p
          className="mt-2 text-sm text-red-600 dark:text-red-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SearchBar;