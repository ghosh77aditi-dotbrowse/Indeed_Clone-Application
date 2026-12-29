import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  FileText,
  Clock,
  Building2,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const MyApplicationsPage = () => {
  const { user, openAuthModal, quickDemoLogin } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      if (user) {
        setLoading(true);
        try {
          const res = await api.get('/applications/my-applications');
          if (res.data.success) {
            setApplications(res.data.applications);
          }
        } catch (e) {
          toast.error('Failed to load your applications');
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [user]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Offered':
      case 'Hired':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Interviewing':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Reviewing':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Rejected':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f3f2f1] py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl p-8 border border-gray-200 text-center shadow-sm">
          <FileText className="w-12 h-12 text-[#2557a7] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900">Track Your Job Applications</h2>
          <p className="text-sm text-gray-600 mt-2">
            Sign in to view real-time updates on your applied jobs, recruiter reviews, and interview invites.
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
            <span className="text-xs font-bold text-[#2557a7] uppercase tracking-wider">Job Seeker Hub</span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">My Applications</h1>
            <p className="text-xs text-gray-500 mt-1">Track the status of all your submitted job applications.</p>
          </div>

          <Link
            to="/"
            className="bg-[#2557a7] hover:bg-[#164081] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            Find more jobs
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Applications List */}
        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500 bg-white rounded-2xl border">
            Loading your applications...
          </div>
        ) : applications.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-gray-200 text-center shadow-xs">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900">No applications submitted yet</h3>
            <p className="text-sm text-gray-600 mt-1 max-w-sm mx-auto">
              Start searching for opportunities and use Indeed "Easily Apply" to submit in seconds.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-6 py-2.5 rounded-xl text-sm"
            >
              Browse Open Jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:border-[#2557a7] transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {app.job?.companyLogo ? (
                      <img
                        src={app.job.companyLogo}
                        alt={app.job.companyName}
                        className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#2557a7] font-bold flex items-center justify-center text-lg border border-blue-100 shrink-0">
                        {app.job?.companyName ? app.job.companyName.charAt(0) : 'J'}
                      </div>
                    )}
                    <div>
                      <Link
                        to={app.job ? `/jobs/${app.job._id}` : '#'}
                        className="text-base font-bold text-gray-900 hover:text-[#2557a7] hover:underline"
                      >
                        {app.job?.title || 'Job Position'}
                      </Link>
                      <p className="text-sm font-semibold text-gray-700">{app.job?.companyName}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span>{app.job?.location}</span>
                        {app.job?.locationType && <span>• {app.job.locationType}</span>}
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-2">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusBadge(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Applied on {new Date(app.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Screening Answers / Recruiter Notes info */}
                {app.screeningAnswers && app.screeningAnswers.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-600">
                    <p className="font-semibold text-gray-800 mb-1">Your Responses:</p>
                    <div className="space-y-1">
                      {app.screeningAnswers.map((sa, i) => (
                        <div key={i} className="bg-gray-50 p-2 rounded-lg">
                          <span className="font-medium text-gray-700">{sa.question}</span>: {sa.answer}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
