
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 border-4 border-t-indigo-500 border-r-indigo-500 border-b-indigo-500 border-l-slate-700 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-semibold text-slate-300">
        Generating your quiz...
      </p>
      <p className="text-sm text-slate-400">This might take a moment.</p>
    </div>
  );
};

export default Spinner;
