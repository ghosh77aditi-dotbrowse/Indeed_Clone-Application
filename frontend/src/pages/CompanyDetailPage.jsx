import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { JobCard } from '../components/JobCard';
import { ApplyModal } from '../components/ApplyModal';
import {
  Building2,
  Star,
  MapPin,
  Globe,
  Users,
  Briefcase,
  MessageSquare,
  Check,
  Plus,
  X,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const CompanyDetailPage = () => {
  const { id } = useParams();
  const { user, openAuthModal } = useAuth();

  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'jobs' | 'reviews'
  const [loading, setLoading] = useState(true);

  // Review Modal State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: '',
    jobTitle: 'Current Employee',
    location: 'Remote',
    pros: '',
    cons: '',
    workLifeRating: 5,
    payRating: 5,
    cultureRating: 5,
  });

  // Apply Modal State for Open Jobs
  const [selectedJobForApply, setSelectedJobForApply] = useState(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const fetchCompanyData = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/companies/${id}`);
      if (res.data.success) {
        setCompany(res.data.company);
        setReviews(res.data.reviews || []);
        setJobs(res.data.jobs || []);
      }
    } catch (err) {
      toast.error('Failed to load company details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyData();
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      openAuthModal('login');
      return;
    }
    try {
      const res = await api.post(`/companies/${company._id}/reviews`, reviewForm);
      if (res.data.success) {
        toast.success('Review submitted successfully! Thank you for sharing.');
        setIsReviewModalOpen(false);
        fetchCompanyData();
      }
    } catch (err) {
      toast.error('Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f3f2f1] flex items-center justify-center">
        <p className="font-bold text-gray-600">Loading company profile...</p>
      </div>
    );
  }

  if (!company) return null;

  return (
    <div className="min-h-screen bg-[#f3f2f1] pb-16">
      {/* Banner */}
      <div className="h-64 md:h-80 bg-gradient-to-r from-blue-900 to-indigo-900 relative">
        {company.banner && (
          <img
            src={company.banner}
            alt={company.name}
            className="w-full h-full object-cover opacity-60"
          />
        )}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative h-full flex items-end">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mb-8 pb-4 z-10 w-full">
            {company.logo ? (
              <img
                src={company.logo}
                alt={company.name}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-md bg-white shrink-0"
              />
            ) : (
              <div className="w-24 h-24 rounded-2xl bg-white border-4 border-white text-[#2557a7] font-black flex items-center justify-center text-3xl shadow-md shrink-0">
                {company.name.charAt(0)}
              </div>
            )}

            <div className="flex-1 text-white sm:text-white drop-shadow-md">
              <h1 className="text-2xl md:text-3xl font-black">{company.name}</h1>
              <div className="flex items-center flex-wrap gap-3 text-xs mt-1 font-medium">
                <span>{company.industry}</span>
                <span>•</span>
                <span>{company.headquarters || 'United States'}</span>
                <span>•</span>
                <span className="flex items-center gap-1 font-bold">
                  ★ {company.rating.toFixed(1)} ({company.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Write Review Button */}
            <button
              onClick={() => {
                if (!user) openAuthModal('login');
                else setIsReviewModalOpen(true);
              }}
              className="bg-[#2557a7] hover:bg-[#164081] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md transition-colors shrink-0"
            >
              Write a Review
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex space-x-8">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'jobs', label: `Open Jobs (${jobs.length})` },
            { key: 'reviews', label: `Reviews (${reviews.length})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-4 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? 'border-[#2557a7] text-[#2557a7]'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        {/* TAB 1: Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              {/* About Box */}
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-xs">
                <h2 className="text-lg font-bold text-gray-900 mb-3">About {company.name}</h2>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                  {company.about || 'A world-class organization dedicated to innovation and career development.'}
                </p>
              </div>

              {/* Perks & Benefits */}
              {company.perks && company.perks.length > 0 && (
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-xs">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Company Perks & Benefits</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {company.perks.map((perk, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-800 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Ratings Breakdown & Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs">
                <h3 className="text-base font-bold text-gray-900 mb-4">Ratings Breakdown</h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span className="text-gray-600">Work-Life Balance</span>
                      <span className="text-gray-900">{company.workLifeRating || 4.2} ★</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${((company.workLifeRating || 4.2) / 5) * 100}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span className="text-gray-600">Pay & Benefits</span>
                      <span className="text-gray-900">{company.payRating || 4.5} ★</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#2557a7] rounded-full" style={{ width: `${((company.payRating || 4.5) / 5) * 100}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span className="text-gray-600">Culture & Values</span>
                      <span className="text-gray-900">{company.cultureRating || 4.4} ★</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${((company.cultureRating || 4.4) / 5) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs text-xs space-y-3">
                <h3 className="text-base font-bold text-gray-900 mb-2">Company Information</h3>
                <div>
                  <span className="text-gray-500 font-semibold block">Headquarters</span>
                  <span className="font-bold text-gray-800">{company.headquarters}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold block">Company Size</span>
                  <span className="font-bold text-gray-800">{company.employeeCount}</span>
                </div>
                {company.website && (
                  <div>
                    <span className="text-gray-500 font-semibold block">Website</span>
                    <a href={company.website} target="_blank" rel="noreferrer" className="font-bold text-[#2557a7] hover:underline flex items-center gap-1">
                      {company.website} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Open Jobs */}
        {activeTab === 'jobs' && (
          <div className="space-y-4 max-w-4xl">
            {jobs.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-gray-800">No active job openings right now</h3>
              </div>
            ) : (
              jobs.map((job) => (
                <div
                  key={job._id}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs hover:border-[#2557a7] transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div>
                    <Link to={`/jobs/${job._id}`} className="text-lg font-bold text-gray-900 hover:text-[#2557a7]">
                      {job.title}
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">
                      {job.location} • {job.locationType} • {job.jobType}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      if (!user) openAuthModal('login');
                      else {
                        setSelectedJobForApply(job);
                        setIsApplyModalOpen(true);
                      }
                    }}
                    className="bg-[#2557a7] hover:bg-[#164081] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-xs"
                  >
                    Apply Now
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-4 max-w-4xl">
            {reviews.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-gray-800">No employee reviews yet</h3>
                <p className="text-xs text-gray-500 mt-1">Be the first to share an honest review of working at {company.name}.</p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev._id} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-xs font-bold text-amber-800">
                        <span>{rev.rating}</span>
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      </div>
                      <h4 className="text-base font-bold text-gray-900">{rev.title}</h4>
                    </div>
                    <span className="text-xs text-gray-400">{new Date(rev.createdAt).toLocaleDateString()}</span>
                  </div>

                  <p className="text-xs text-gray-500 font-semibold">{rev.jobTitle} • {rev.location}</p>

                  <div className="space-y-2 text-xs text-gray-700 pt-2">
                    <div>
                      <span className="font-bold text-emerald-700 block">Pros:</span>
                      <p>{rev.pros}</p>
                    </div>
                    <div>
                      <span className="font-bold text-rose-700 block">Cons:</span>
                      <p>{rev.cons}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Write Review Modal Dialog */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl p-6 border border-gray-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="text-base font-bold text-gray-900">Write a Review for {company.name}</h3>
              <button onClick={() => setIsReviewModalOpen(false)} className="p-1 rounded-full text-gray-400 hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Overall Rating (1-5)</label>
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm font-semibold"
                >
                  <option value="5">5 ★★★★★ - Excellent</option>
                  <option value="4">4 ★★★★☆ - Good</option>
                  <option value="3">3 ★★★☆☆ - Average</option>
                  <option value="2">2 ★★☆☆☆ - Below Average</option>
                  <option value="1">1 ★☆☆☆☆ - Poor</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Review Headline *</label>
                <input
                  type="text"
                  required
                  value={reviewForm.title}
                  onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                  placeholder="e.g. Great engineering culture and learning environment"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Pros *</label>
                <textarea
                  rows={3}
                  required
                  value={reviewForm.pros}
                  onChange={(e) => setReviewForm({ ...reviewForm, pros: e.target.value })}
                  placeholder="What are the best parts of working here?"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                ></textarea>
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">Cons *</label>
                <textarea
                  rows={3}
                  required
                  value={reviewForm.cons}
                  onChange={(e) => setReviewForm({ ...reviewForm, cons: e.target.value })}
                  placeholder="What could be improved?"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-6 py-2 rounded-lg"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Apply Modal */}
      {selectedJobForApply && (
        <ApplyModal
          job={selectedJobForApply}
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
        />
      )}
    </div>
  );
};
