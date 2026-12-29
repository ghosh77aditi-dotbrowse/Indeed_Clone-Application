import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Bookmark,
  Share2,
  MapPin,
  DollarSign,
  IndianRupee,
  Briefcase,
  Clock,
  Building2,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Check,
  Zap,
  Sparkles,
  PlusCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { calculateJobMatch } from '../utils/skillMatcher';
import toast from 'react-hot-toast';

export const JobDetailPane = ({
  job,
  onApplyClick,
  onToggleSave,
  isSaved,
  hasApplied,
}) => {
  const [copied, setCopied] = useState(false);
  const { user } = useAuth();
  const matchResult = calculateJobMatch(user, job);

  if (!job) {
    return (
      <div className="bg-white rounded-2xl p-12 border border-gray-200 text-center text-gray-500">
        <Building2 className="w-12 h-12 mx-auto text-gray-300 mb-3" />
        <h3 className="text-lg font-bold text-gray-700">Select a job to view details</h3>
        <p className="text-sm text-gray-500 mt-1">
          Click on any job card on the left to see full descriptions, requirements, and apply directly.
        </p>
      </div>
    );
  }

  const formatSalary = () => {
    if (!job.salaryMin && !job.salaryMax) return 'Competitive salary';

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

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.origin + `/jobs/${job._id}`);
    setCopied(true);
    toast.success('Job link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
      {/* Top Header Card */}
      <div className="p-6 md:p-8 border-b border-gray-200">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
              {job.title}
            </h1>

            <div className="mt-2 flex items-center flex-wrap gap-2 text-base text-gray-800">
              <Link
                to={job.company ? `/companies/${job.company._id || job.company}` : `/companies`}
                className="font-bold hover:underline text-gray-900 flex items-center gap-1"
              >
                {job.companyName}
                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
              </Link>
              {job.companyRating && (
                <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-xs font-bold text-amber-800">
                  <span>{job.companyRating.toFixed(1)}</span>
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  <span className="text-gray-500 font-normal">({job.companyReviewCount || 45})</span>
                </div>
              )}
            </div>

            <div className="mt-1 text-sm text-gray-600 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
              <span>{job.location}</span>
              <span className="text-gray-400">•</span>
              <span className="font-semibold text-blue-700">{job.locationType}</span>
            </div>
          </div>

          {/* Company Logo */}
          {job.companyLogo && (
            <img
              src={job.companyLogo}
              alt={job.companyName}
              className="w-14 h-14 rounded-xl object-cover border border-gray-200 shrink-0 shadow-xs hidden sm:block"
            />
          )}
        </div>

        {/* AI Skill Fit Analysis Box */}
        {matchResult && (
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-50/80 to-emerald-50/80 border border-blue-200/80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-gray-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Sparkles className="w-4 h-4 text-[#2557a7]" />
                AI Job Match & Skill Fit Analysis
              </span>
              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                {matchResult.score}% Strong Match
              </span>
            </div>

            {/* Matched skills */}
            {matchResult.matchedSkills.length > 0 && (
              <div className="text-xs mt-2">
                <span className="text-gray-600 font-semibold block mb-1">Your Matched Skills:</span>
                <div className="flex flex-wrap gap-1.5">
                  {matchResult.matchedSkills.map((s, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold">
                      <Check className="w-3 h-3 text-emerald-600" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Missing recommended skills */}
            {matchResult.missingSkills.length > 0 && (
              <div className="text-xs mt-2.5 pt-2 border-t border-blue-200/50">
                <span className="text-gray-600 font-semibold block mb-1">Skills Desired for this Role:</span>
                <div className="flex flex-wrap gap-1.5">
                  {matchResult.missingSkills.map((s, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-gray-300 text-gray-700 font-medium">
                      + {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="mt-6 flex items-center gap-3">
          {hasApplied ? (
            <button
              disabled
              className="bg-emerald-50 text-emerald-700 font-bold px-6 py-3 rounded-xl flex items-center gap-2 border border-emerald-300 cursor-default text-base"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Application Submitted
            </button>
          ) : (
            <button
              onClick={() => onApplyClick(job)}
              className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all flex items-center gap-2 text-base cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Apply now</span>
            </button>
          )}

          <button
            onClick={() => onToggleSave(job._id)}
            className={`p-3.5 rounded-xl border font-semibold flex items-center gap-2 transition-colors ${
              isSaved
                ? 'bg-blue-50 border-[#2557a7] text-[#2557a7]'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save job'}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-[#2557a7]' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            className="p-3.5 rounded-xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-semibold transition-colors"
            title="Share job"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 md:p-8 space-y-8">
        {/* Job Specs Box */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Job details</h2>
          <div className="space-y-3">
            {/* Pay */}
            <div className="flex items-start gap-3">
              <IndianRupee className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Pay</p>
                <p className="text-sm font-bold text-gray-900">{formatSalary()}</p>
              </div>
            </div>

            {/* Job Type */}
            <div className="flex items-start gap-3">
              <Briefcase className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Job type</p>
                <span className="inline-block mt-0.5 text-xs font-semibold px-2.5 py-1 rounded bg-gray-100 text-gray-800">
                  {job.jobType}
                </span>
              </div>
            </div>

            {/* Shift & Schedule */}
            {job.shiftAndSchedule && (
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Shift and schedule</p>
                  <p className="text-sm text-gray-800">{job.shiftAndSchedule}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Benefits Section */}
        {job.benefits && job.benefits.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Benefits</h2>
            <div className="flex flex-wrap gap-2">
              {job.benefits.map((benefit, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  {benefit}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Qualifications Section */}
        {job.qualifications && job.qualifications.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Qualifications & Requirements</h2>
            <ul className="space-y-2">
              {job.qualifications.map((q, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-800">
                  <CheckCircle2 className="w-4 h-4 text-[#2557a7] shrink-0 mt-0.5" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Full Job Description */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-3">Full job description</h2>
          <div className="text-sm text-gray-800 leading-relaxed space-y-4 whitespace-pre-line font-normal">
            {job.description}
          </div>
        </div>

        {/* Responsibilities */}
        {job.responsibilities && job.responsibilities.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Responsibilities</h2>
            <ul className="space-y-2">
              {job.responsibilities.map((r, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2557a7] shrink-0 mt-2"></span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Company Card Footer */}
        <div className="pt-6 border-t border-gray-200 bg-gray-50 -mx-6 md:-mx-8 -mb-6 md:-mb-8 p-6 md:p-8">
          <div className="flex items-center gap-4 mb-3">
            {job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt={job.companyName}
                className="w-12 h-12 rounded-xl object-cover border border-gray-200"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#2557a7] flex items-center justify-center font-bold text-lg">
                {job.companyName.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="font-bold text-gray-900 text-base">{job.companyName}</h3>
              <p className="text-xs text-gray-500">
                {job.location} • {job.companyRating || 4.2} ★ ({job.companyReviewCount || 50} reviews)
              </p>
            </div>
          </div>
          <Link
            to={job.company ? `/companies/${job.company._id || job.company}` : `/companies`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2557a7] hover:underline"
          >
            <span>Explore company profile & reviews</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
