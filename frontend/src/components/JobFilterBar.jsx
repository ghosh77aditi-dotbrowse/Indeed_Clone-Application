import React, { useState } from 'react';
import { ChevronDown, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';

export const JobFilterBar = ({
  filters,
  setFilters,
  onApplyFilters,
  onResetFilters,
  totalJobs,
}) => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const handleSelect = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    setActiveDropdown(null);
  };

  const hasActiveFilters =
    (filters.datePosted && filters.datePosted !== 'all') ||
    (filters.locationType && filters.locationType !== 'All') ||
    (filters.jobType && filters.jobType !== 'All') ||
    (filters.experienceLevel && filters.experienceLevel !== 'All') ||
    (filters.minSalary && filters.minSalary !== '0');

  return (
    <div className="bg-white border-b border-gray-200 py-3 px-4 sm:px-6 relative z-30">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Date Posted */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('datePosted')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                filters.datePosted && filters.datePosted !== 'all'
                  ? 'bg-blue-50 border-[#2557a7] text-[#2557a7]'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <span>
                {filters.datePosted === '24h'
                  ? 'Last 24 hours'
                  : filters.datePosted === '3d'
                  ? 'Last 3 days'
                  : filters.datePosted === '7d'
                  ? 'Last 7 days'
                  : filters.datePosted === '14d'
                  ? 'Last 14 days'
                  : 'Date posted'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {activeDropdown === 'datePosted' && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in">
                {[
                  { label: 'All dates', value: 'all' },
                  { label: 'Last 24 hours', value: '24h' },
                  { label: 'Last 3 days', value: '3d' },
                  { label: 'Last 7 days', value: '7d' },
                  { label: 'Last 14 days', value: '14d' },
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => handleSelect('datePosted', item.value)}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-[#2557a7] flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    {filters.datePosted === item.value && <Check className="w-3.5 h-3.5 text-[#2557a7]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Remote / Location Type */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('locationType')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                filters.locationType && filters.locationType !== 'All'
                  ? 'bg-blue-50 border-[#2557a7] text-[#2557a7]'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <span>{filters.locationType !== 'All' ? filters.locationType : 'Remote / On-site'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {activeDropdown === 'locationType' && (
              <div className="absolute left-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in">
                {['All', 'Remote', 'Hybrid', 'On-site'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSelect('locationType', item)}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-[#2557a7] flex items-center justify-between"
                  >
                    <span>{item}</span>
                    {filters.locationType === item && <Check className="w-3.5 h-3.5 text-[#2557a7]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Job Type */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('jobType')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                filters.jobType && filters.jobType !== 'All'
                  ? 'bg-blue-50 border-[#2557a7] text-[#2557a7]'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <span>{filters.jobType !== 'All' ? filters.jobType : 'Job type'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {activeDropdown === 'jobType' && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in">
                {['All', 'Full-time', 'Part-time', 'Contract', 'Internship'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSelect('jobType', item)}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-[#2557a7] flex items-center justify-between"
                  >
                    <span>{item}</span>
                    {filters.jobType === item && <Check className="w-3.5 h-3.5 text-[#2557a7]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Experience Level */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('experienceLevel')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                filters.experienceLevel && filters.experienceLevel !== 'All'
                  ? 'bg-blue-50 border-[#2557a7] text-[#2557a7]'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <span>{filters.experienceLevel !== 'All' ? filters.experienceLevel : 'Experience level'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {activeDropdown === 'experienceLevel' && (
              <div className="absolute left-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in">
                {['All', 'Entry Level', 'Mid Level', 'Senior Level', 'Lead / Principal'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSelect('experienceLevel', item)}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-[#2557a7] flex items-center justify-between"
                  >
                    <span>{item}</span>
                    {filters.experienceLevel === item && <Check className="w-3.5 h-3.5 text-[#2557a7]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pay / Salary */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('minSalary')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                filters.minSalary && filters.minSalary !== '0'
                  ? 'bg-blue-50 border-[#2557a7] text-[#2557a7]'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <span>{filters.minSalary && filters.minSalary !== '0' ? `₹${Number(filters.minSalary).toLocaleString()}+` : 'Pay estimate'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {activeDropdown === 'minSalary' && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in">
                {[
                  { label: 'Any salary', value: '0' },
                  { label: '₹60,000+ / yr', value: '60000' },
                  { label: '₹90,000+ / yr', value: '90000' },
                  { label: '₹120,000+ / yr', value: '120000' },
                  { label: '₹150,000+ / yr', value: '150000' },
                  { label: '₹180,000+ / yr', value: '180000' },
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => handleSelect('minSalary', item.value)}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-[#2557a7] flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    {filters.minSalary === item.value && <Check className="w-3.5 h-3.5 text-[#2557a7]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reset Filters */}
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="px-3 py-1.5 text-xs font-semibold text-gray-600 hover:text-red-600 flex items-center gap-1 hover:bg-red-50 rounded-full transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset filters
            </button>
          )}
        </div>

        {/* Right: Sort & Results Count */}
        <div className="flex items-center space-x-3 text-xs text-gray-600">
          <span className="font-semibold">{totalJobs} jobs found</span>
          <div className="h-4 w-px bg-gray-300"></div>
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-gray-500">Sort by:</span>
            <select
              value={filters.sort || 'date'}
              onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}
              className="bg-transparent font-bold text-gray-900 border-none focus:outline-none cursor-pointer hover:text-[#2557a7]"
            >
              <option value="date">date</option>
              <option value="relevance">relevance</option>
              <option value="salary">salary</option>
              <option value="rating">company rating</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
