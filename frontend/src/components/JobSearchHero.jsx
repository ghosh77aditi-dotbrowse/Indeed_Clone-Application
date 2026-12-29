import React from 'react';
import { Search, MapPin, X } from 'lucide-react';

export const JobSearchHero = ({
  what,
  setWhat,
  where,
  setWhere,
  onSearch,
  onQuickTagClick,
}) => {
  const popularKeywords = [
    'Remote',
    'Full Stack Developer',
    'React Developer',
    'Software Engineer',
    'Data Scientist',
    'Machine Learning',
    'DevOps',
    'Entry Level',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <div className="bg-white border-b border-[#d4d2d0] py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex flex-col md:flex-row items-stretch bg-white border-2 border-[#2557a7] rounded-xl md:rounded-2xl shadow-lg overflow-hidden">
            {/* "What" Input */}
            <div className="flex-1 flex items-center px-4 py-3.5 border-b md:border-b-0 md:border-r border-gray-200 relative group">
              <Search className="w-5 h-5 text-gray-400 group-focus-within:text-[#2557a7] shrink-0 mr-3" />
              <div className="flex-1">
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  What
                </label>
                <input
                  type="text"
                  value={what}
                  onChange={(e) => setWhat(e.target.value)}
                  placeholder="Job title, keywords, or company"
                  className="w-full text-base font-semibold text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
                />
              </div>
              {what && (
                <button
                  type="button"
                  onClick={() => setWhat('')}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* "Where" Input */}
            <div className="flex-1 flex items-center px-4 py-3.5 relative group">
              <MapPin className="w-5 h-5 text-gray-400 group-focus-within:text-[#2557a7] shrink-0 mr-3" />
              <div className="flex-1">
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  Where
                </label>
                <input
                  type="text"
                  value={where}
                  onChange={(e) => setWhere(e.target.value)}
                  placeholder='Kolkata, Bengaluru, Mumbai or "Remote"'
                  className="w-full text-base font-semibold text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
                />
              </div>
              {where && (
                <button
                  type="button"
                  onClick={() => setWhere('')}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Find Jobs Button */}
            <div className="p-2 bg-white flex items-center">
              <button
                type="submit"
                className="w-full md:w-auto bg-[#2557a7] hover:bg-[#164081] text-white px-8 py-3.5 rounded-lg md:rounded-xl font-bold text-base shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Find jobs</span>
              </button>
            </div>
          </div>
        </form>

        {/* Popular searches suggestions */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
          <span className="text-gray-500 font-semibold shrink-0">Popular:</span>
          {popularKeywords.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onQuickTagClick(tag)}
              className="shrink-0 bg-gray-100 hover:bg-blue-50 hover:text-[#2557a7] hover:border-blue-200 text-gray-700 font-medium px-3 py-1.5 rounded-full border border-gray-200 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
