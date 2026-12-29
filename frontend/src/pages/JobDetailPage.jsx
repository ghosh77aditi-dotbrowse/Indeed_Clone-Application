import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { JobDetailPane } from '../components/JobDetailPane';
import { ApplyModal } from '../components/ApplyModal';
import { ArrowLeft, ChevronRight, Home, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const JobDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/jobs/${id}`);
        if (res.data.success) {
          setJob(res.data.job);
        }
      } catch (err) {
        toast.error('Job not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, navigate]);

  // Check if current user has applied
  useEffect(() => {
    const checkApplied = async () => {
      if (user && user.role === 'seeker') {
        try {
          const res = await api.get('/applications/my-applications');
          if (res.data.success) {
            const match = res.data.applications.some(
              (app) => (app.job?._id || app.job) === id
            );
            setHasApplied(match);
          }
        } catch (e) {
          // ignore
        }
      }
    };
    if (user) checkApplied();
  }, [user, id]);

  const handleToggleSave = async (jobId) => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    try {
      const res = await api.post(`/saved-jobs/${jobId}`);
      if (res.data.success) {
        toast.success(res.data.message);
        setJob((prev) => ({ ...prev, isSaved: res.data.saved }));
      }
    } catch (e) {
      toast.error('Failed to save job');
    }
  };

  const handleApplyClick = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    setIsApplyModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f3f2f1]">
        <div className="flex items-center gap-3 text-[#2557a7]">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="font-bold text-gray-700">Loading job details...</span>
        </div>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-6">
          <Link to="/" className="hover:text-[#2557a7] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/" className="hover:text-[#2557a7]">
            Jobs
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 truncate max-w-xs">{job.title}</span>
        </div>

        {/* Back Link */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#2557a7] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to search results
        </button>

        {/* Job Detail Container */}
        <JobDetailPane
          job={job}
          onApplyClick={handleApplyClick}
          onToggleSave={handleToggleSave}
          isSaved={job.isSaved}
          hasApplied={hasApplied}
        />
      </div>

      {/* Application Modal */}
      <ApplyModal
        job={job}
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        onSuccess={() => setHasApplied(true)}
      />
    </div>
  );
};
