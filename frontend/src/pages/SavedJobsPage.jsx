import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { ApplyModal } from '../components/ApplyModal';
import {
  Bookmark,
  MapPin,
  DollarSign,
  Trash2,
  Zap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const SavedJobsPage = () => {
  const { user, openAuthModal, quickDemoLogin } = useAuth();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobForApply, setSelectedJobForApply] = useState(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const fetchSavedJobs = async () => {
    if (user) {
      setLoading(true);
      try {
        const res = await api.get('/saved-jobs');
        if (res.data.success) {
          setSavedJobs(res.data.jobs);
        }
      } catch (e) {
        toast.error('Failed to load saved jobs');
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedJobs();
  }, [user]);

  const handleRemoveSaved = async (jobId) => {
    try {
      const res = await api.post(`/saved-jobs/${jobId}`);
      if (res.data.success) {
        toast.success('Job removed from saved');
        setSavedJobs((prev) => prev.filter((j) => j._id !== jobId));
      }
    } catch (e) {
      toast.error('Failed to remove job');
    }
  };

  const handleApply = (job) => {
    setSelectedJobForApply(job);
    setIsApplyModalOpen(true);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f3f2f1] py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl p-8 border border-gray-200 text-center shadow-sm">
          <Bookmark className="w-12 h-12 text-[#2557a7] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900">Your Saved Jobs</h2>
          <p className="text-sm text-gray-600 mt-2">
            Sign in to access your saved job postings and apply at your convenience.
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <button
              onClick={() => quickDemoLogin('seeker')}
              className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Sign in as Demo Seeker
            </button>
            <button
              onClick={() => openAuthModal('login')}
              className="border border-gray-300 text-gray-700 font-semibold py-2 rounded-xl text-sm"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#2557a7] uppercase tracking-wider">Bookmarked</span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">Saved Jobs ({savedJobs.length})</h1>
            <p className="text-xs text-gray-500 mt-1">Jobs you have saved to review or apply for later.</p>
          </div>

          <Link
            to="/"
            className="bg-[#2557a7] hover:bg-[#164081] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            Find more jobs
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Saved Jobs List */}
        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500 bg-white rounded-2xl border">
            Loading your saved jobs...
          </div>
        ) : savedJobs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-gray-200 text-center shadow-xs">
            <Bookmark className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900">You don't have any saved jobs yet</h3>
            <p className="text-sm text-gray-600 mt-1 max-w-sm mx-auto">
              Click the bookmark icon on any job card to save it for easy access anytime.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-6 py-2.5 rounded-xl text-sm"
            >
              Explore Job Listings
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {savedJobs.map((job) => (
              <div
                key={job._id}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:border-[#2557a7] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  {job.companyLogo ? (
                    <img
                      src={job.companyLogo}
                      alt={job.companyName}
                      className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#2557a7] font-bold flex items-center justify-center text-lg border border-blue-100 shrink-0">
                      {job.companyName ? job.companyName.charAt(0) : 'J'}
                    </div>
                  )}
                  <div>
                    <Link
                      to={`/jobs/${job._id}`}
                      className="text-base font-bold text-gray-900 hover:text-[#2557a7] hover:underline"
                    >
                      {job.title}
                    </Link>
                    <p className="text-sm font-semibold text-gray-700">{job.companyName}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{job.location}</span>
                      {job.locationType && <span>• {job.locationType}</span>}
                      {job.salaryMin && (
                        <span>• ₹{(job.salaryMin / 100000).toFixed(1)}L - ₹{(job.salaryMax / 100000).toFixed(1)}L/yr</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:self-center self-end">
                  <button
                    onClick={() => handleApply(job)}
                    className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs"
                  >
                    <Zap className="w-3.5 h-3.5 fill-white" />
                    Apply now
                  </button>
                  <button
                    onClick={() => handleRemoveSaved(job._id)}
                    className="p-2 text-gray-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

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
