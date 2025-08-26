
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <div className="w-12 h-12 border-4 border-t-purple-400 border-r-purple-400 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
      <p className="text-gray-300 text-lg">Creating your personal soundtrack...</p>
    </div>
  );
};

export default LoadingSpinner;
