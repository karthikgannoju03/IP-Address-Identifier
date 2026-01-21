import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-6 px-4 md:px-6 mt-12 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          IP Info provides technical data about IP addresses. We respect your privacy and do not store any personal data.
        </p>
        
        <div className="mt-4 flex justify-center items-center text-sm text-gray-500 dark:text-gray-400">
          <span>© {currentYear} IP Info</span>
          <span className="mx-2">•</span>
          <span className="flex items-center">
            Made with <Heart size={14} className="mx-1 text-red-500" /> by StackBlitz
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;