import React from 'react';
import { Star, Bookmark, Zap, Clock, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { calculateJobMatch } from '../utils/skillMatcher';

export const JobCard = ({ job, isSelected, onSelect, onToggleSave, isSaved }) => {
  const { user } = useAuth();
  const matchResult = calculateJobMatch(user, job);

  const formatSalary = () => {
    if (!job.salaryMin && !job.salaryMax) return null;

    const period = job.salaryPeriod || 'year';
    const conversionRate = job.currency === '$' ? 83 : 1;

    const fmt = (value) => {
      const amount = value * conversionRate;
      const lakhs = amount / 100000;
      return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(1)}L`;
    };

    if (job.salaryMin && job.salaryMax) {
      return `${fmt(job.salaryMin)} - ${fmt(job.salaryMax)} a ${period}`;
    }
    if (job.salaryMin) return `From ${fmt(job.salaryMin)} a ${period}`;
    return `Up to ${fmt(job.salaryMax)} a ${period}`;
  };

  const timeAgo = (dateStr) => {
    if (!dateStr) return 'Posted recently';
    const diff = Math.floor((new Date() - new Date(dateStr)) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Posted today';
    if (diff === 1) return 'Posted 1 day ago';
    if (diff < 30) return `Active ${diff} days ago`;
    return 'Posted 30+ days ago';
  };

  return (
    <div
      onClick={() => onSelect(job)}
      className={`bg-white rounded-xl p-5 border transition-all cursor-pointer relative hover:shadow-md ${
        isSelected
          ? 'border-[#2557a7] ring-2 ring-blue-100 shadow-sm'
          : 'border-gray-200 hover:border-gray-400'
      }`}
    >
      {/* Top Meta: Urgency, Hiring badge & AI Match Score */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          {matchResult && (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shadow-xs ${
                matchResult.score >= 80
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-blue-100 text-blue-800 border border-blue-300'
              }`}
            >
              <Sparkles className="w-3 h-3 text-emerald-600" />
              {matchResult.score}% Fit Match
            </span>
          )}

          {job.urgentlyHiring && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
              <Zap className="w-3 h-3 fill-rose-600 text-rose-600" />
              Urgently hiring
            </span>
          )}

          {job.responsiveEmployer && !matchResult && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              Responsive employer
            </span>
          )}
        </div>

        {/* Save Bookmark Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(job._id);
          }}
          className={`p-1.5 rounded-full hover:bg-gray-100 transition-colors ${
            isSaved ? 'text-[#2557a7] fill-[#2557a7]' : 'text-gray-400 hover:text-gray-700'
          }`}
          title={isSaved ? 'Job saved' : 'Save job'}
        >
          <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-[#2557a7]' : ''}`} />
        </button>
      </div>

      {/* Job Title */}
      <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#2557a7] transition-colors leading-snug line-clamp-2">
        {job.title}
      </h3>

      {/* Company Name & Rating */}
      <div className="mt-1 flex items-center flex-wrap gap-2 text-sm text-gray-700">
        <span className="font-semibold text-gray-900">{job.companyName}</span>
        {job.companyRating && (
          <div className="flex items-center gap-0.5 bg-gray-100 px-1.5 py-0.5 rounded text-xs font-bold text-gray-800">
            <span>{job.companyRating.toFixed(1)}</span>
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          </div>
        )}
      </div>

      {/* Location */}
      <div className="mt-1 text-sm text-gray-600 flex items-center gap-1.5">
        <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        <span>{job.location}</span>
        {job.locationType === 'Remote' && (
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#2557a7]">
            Remote
          </span>
        )}
      </div>

      {/* Salary & Job Type Badges */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {formatSalary() && (
          <span className="inline-flex items-center gap-1 font-bold text-sm text-gray-900 bg-gray-100 px-2.5 py-1 rounded-md">
            {formatSalary()}
          </span>
        )}
        <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
          {job.jobType}
        </span>
        {job.experienceLevel && (
          <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
            {job.experienceLevel}
          </span>
        )}
      </div>

      {/* Easily Apply tag */}
      {job.easilyApply && (
        <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#2557a7]">
          <span className="w-2 h-2 rounded-full bg-[#2557a7]"></span>
          <span>Easily apply</span>
        </div>
      )}

      {/* Bullet summary snippets */}
      {job.qualifications && job.qualifications.length > 0 && (
        <ul className="mt-3 text-xs text-gray-600 space-y-1">
          <li className="flex items-start gap-1.5">
            <span className="text-gray-400 mt-0.5">•</span>
            <span className="line-clamp-1">{job.qualifications[0]}</span>
          </li>
          {job.qualifications[1] && (
            <li className="flex items-start gap-1.5">
              <span className="text-gray-400 mt-0.5">•</span>
              <span className="line-clamp-1">{job.qualifications[1]}</span>
            </li>
          )}
        </ul>
      )}

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3 text-gray-400" />
          {timeAgo(job.createdAt)}
        </span>
        {job.applicantsCount > 0 && (
          <span className="text-gray-500 font-medium">
            {job.applicantsCount} applicant{job.applicantsCount > 1 ? 's' : ''}
          </span>
        )}
      </div>
    </div>
  );
};
