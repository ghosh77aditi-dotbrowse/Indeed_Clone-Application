import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Briefcase,
  Users,
  Eye,
  CheckCircle2,
  Clock,
  ChevronRight,
  Search,
  PlusCircle,
  FileText,
  Mail,
  Phone,
  Calendar,
  X,
  ExternalLink,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const EmployerDashboardPage = () => {
  const { user, openAuthModal, quickDemoLogin } = useAuth();

  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    reviewing: 0,
    interviewing: 0,
    hired: 0,
  });

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Candidate pipeline state
  const [selectedJobForApplicants, setSelectedJobForApplicants] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, jobsRes] = await Promise.all([
        api.get('/applications/stats'),
        api.get('/jobs/employer/my-jobs'),
      ]);

      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
      }
      if (jobsRes.data.success) {
        setJobs(jobsRes.data.jobs);
        if (jobsRes.data.jobs.length > 0 && !selectedJobForApplicants) {
          fetchJobApplicants(jobsRes.data.jobs[0]);
        }
      }
    } catch (err) {
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobApplicants = async (job) => {
    setSelectedJobForApplicants(job);
    setLoadingApplicants(true);
    try {
      const res = await api.get(`/applications/job/${job._id}`);
      if (res.data.success) {
        setApplicants(res.data.applications);
        if (res.data.applications.length > 0) {
          setSelectedApplicant(res.data.applications[0]);
        } else {
          setSelectedApplicant(null);
        }
      }
    } catch (err) {
      toast.error('Failed to load candidate applications');
    } finally {
      setLoadingApplicants(false);
    }
  };

  useEffect(() => {
    if (user && (user.role === 'employer' || user.role === 'admin')) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleUpdateStatus = async (applicationId, newStatus) => {
    try {
      const res = await api.put(`/applications/${applicationId}/status`, { status: newStatus });
      if (res.data.success) {
        toast.success(`Candidate status updated to ${newStatus}`);
        setApplicants((prev) =>
          prev.map((a) => (a._id === applicationId ? { ...a, status: newStatus } : a))
        );
        if (selectedApplicant && selectedApplicant._id === applicationId) {
          setSelectedApplicant((prev) => ({ ...prev, status: newStatus }));
        }
      }
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleSaveRecruiterNotes = async (applicationId, notes) => {
    try {
      const res = await api.put(`/applications/${applicationId}/status`, { recruiterNotes: notes });
      if (res.data.success) {
        toast.success('Recruiter notes saved!');
      }
    } catch (err) {
      toast.error('Failed to save notes');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job posting?')) return;
    try {
      const res = await api.delete(`/jobs/${jobId}`);
      if (res.data.success) {
        toast.success('Job deleted successfully');
        setJobs((prev) => prev.filter((j) => j._id !== jobId));
        if (selectedJobForApplicants?._id === jobId) {
          setSelectedJobForApplicants(null);
          setApplicants([]);
        }
      }
    } catch (err) {
      toast.error('Failed to delete job');
    }
  };

  if (!user || user.role !== 'employer') {
    return (
      <div className="min-h-screen bg-[#f3f2f1] py-16 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-2xl p-8 border border-gray-200 shadow-sm text-center">
          <Briefcase className="w-12 h-12 text-[#2557a7] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900">Employer Hub & Candidate Pipeline</h2>
          <p className="text-sm text-gray-600 mt-2">
            Sign in with an employer account to post jobs, manage applicant pipelines, review resumes, and schedule interviews.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => quickDemoLogin('employer')}
              className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-6 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Sign in as Demo Employer (Stripe)
            </button>
            <button
              onClick={() => openAuthModal('login')}
              className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2.5 rounded-xl text-sm"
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Hub Bar */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#2557a7] uppercase tracking-wider">
                Recruiter Portal
              </span>
              <span className="text-xs bg-blue-100 text-blue-800 font-semibold px-2 py-0.5 rounded-full">
                {user.companyName || 'Featured Employer'}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mt-1">
              Candidate Pipeline Dashboard
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Welcome back, {user.name}. Manage your posted job listings and review applicants.
            </p>
          </div>

          <Link
            to="/employer/post-job"
            className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 shadow-sm transition-colors self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            Post Another Job
          </Link>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <p className="text-xs font-bold text-gray-500 uppercase">Active Jobs</p>
            <p className="text-2xl font-black text-gray-900 mt-1">{stats.activeJobs}</p>
            <p className="text-[11px] text-gray-400 mt-1">{stats.totalJobs} total jobs posted</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <p className="text-xs font-bold text-gray-500 uppercase">Total Candidates</p>
            <p className="text-2xl font-black text-[#2557a7] mt-1">{stats.totalApplications}</p>
            <p className="text-[11px] text-gray-400 mt-1">Applied across all postings</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <p className="text-xs font-bold text-gray-500 uppercase">In Review</p>
            <p className="text-2xl font-black text-amber-600 mt-1">{stats.reviewing}</p>
            <p className="text-[11px] text-gray-400 mt-1">Awaiting recruiter action</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <p className="text-xs font-bold text-gray-500 uppercase">Interview / Hired</p>
            <p className="text-2xl font-black text-emerald-600 mt-1">
              {stats.interviewing + stats.hired}
            </p>
            <p className="text-[11px] text-gray-400 mt-1">{stats.hired} candidates hired</p>
          </div>
        </div>

        {/* Main Section: Jobs List & Applicant Pipeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Employer's Posted Jobs */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center justify-between">
              <span>Your Posted Jobs ({jobs.length})</span>
            </h2>

            {loading ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-gray-200">
                Loading jobs...
              </div>
            ) : jobs.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center">
                <Briefcase className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="font-bold text-gray-700 text-sm">You have not posted any jobs yet</p>
                <Link
                  to="/employer/post-job"
                  className="mt-3 inline-block bg-[#2557a7] text-white text-xs font-bold px-4 py-2 rounded-lg"
                >
                  Create your first job
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div
                    key={job._id}
                    onClick={() => fetchJobApplicants(job)}
                    className={`p-4 rounded-xl border bg-white cursor-pointer transition-all ${
                      selectedJobForApplicants?._id === job._id
                        ? 'border-[#2557a7] ring-2 ring-blue-100 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 hover:text-[#2557a7]">
                          {job.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {job.location} • {job.jobType} • {job.locationType}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          job.status === 'active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {job.status}
                      </span>
                    </div>

                    <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                      <span className="font-semibold text-[#2557a7] flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {job.applicantsCount || 0} candidate{job.applicantsCount === 1 ? '' : 's'}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteJob(job._id);
                        }}
                        className="text-gray-400 hover:text-red-600"
                        title="Delete job"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Candidate Pipeline for Selected Job */}
          <div className="lg:col-span-7">
            {selectedJobForApplicants ? (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#2557a7] uppercase">Reviewing Candidates For</span>
                    <h2 className="text-lg font-bold text-gray-900">{selectedJobForApplicants.title}</h2>
                  </div>
                  <span className="text-xs font-bold text-gray-700 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-xs">
                    {applicants.length} Total Applicants
                  </span>
                </div>

                {loadingApplicants ? (
                  <div className="p-12 text-center text-sm text-gray-500">Loading candidate list...</div>
                ) : applicants.length === 0 ? (
                  <div className="p-12 text-center text-gray-500">
                    <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="font-bold text-gray-800 text-base">No applicants yet for this posting</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Candidates applying to this position will show up here instantly with their resumes and screening answers.
                    </p>
                  </div>
                ) : (
                  <div className="p-6 space-y-6">
                    {/* Applicants List */}
                    <div className="space-y-4">
                      {applicants.map((app) => (
                        <div
                          key={app._id}
                          className={`p-5 rounded-xl border transition-all ${
                            selectedApplicant?._id === app._id
                              ? 'border-[#2557a7] bg-blue-50/30'
                              : 'border-gray-200 bg-white'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <h4 className="text-base font-bold text-gray-900">{app.fullName}</h4>
                              <div className="flex items-center gap-3 text-xs text-gray-600 mt-1 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                                  {app.email}
                                </span>
                                {app.phone && (
                                  <span className="flex items-center gap-1">
                                    <Phone className="w-3.5 h-3.5 text-gray-400" />
                                    {app.phone}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Candidate Status Selector */}
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-gray-500">Status:</span>
                              <select
                                value={app.status}
                                onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                                className={`text-xs font-bold px-3 py-1.5 rounded-lg border cursor-pointer ${
                                  app.status === 'Hired'
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                    : app.status === 'Interviewing'
                                    ? 'bg-purple-50 text-purple-800 border-purple-300'
                                    : app.status === 'Reviewing'
                                    ? 'bg-blue-50 text-blue-800 border-blue-300'
                                    : app.status === 'Rejected'
                                    ? 'bg-rose-50 text-rose-800 border-rose-300'
                                    : 'bg-gray-100 text-gray-800 border-gray-300'
                                }`}
                              >
                                <option value="Applied">Applied</option>
                                <option value="Reviewing">Reviewing</option>
                                <option value="Interviewing">Interviewing</option>
                                <option value="Offered">Offered</option>
                                <option value="Hired">Hired</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </div>
                          </div>

                          {/* Screening Answers preview */}
                          {app.screeningAnswers && app.screeningAnswers.length > 0 && (
                            <div className="mt-3 bg-gray-50 p-3 rounded-lg text-xs space-y-1.5 border border-gray-100">
                              <p className="font-bold text-gray-700">Screening Answers:</p>
                              {app.screeningAnswers.map((sa, i) => (
                                <div key={i} className="text-gray-600">
                                  <span className="font-semibold text-gray-800">{sa.question}</span>: {sa.answer || 'Not answered'}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Cover letter snippet */}
                          {app.coverLetter && (
                            <div className="mt-3 text-xs text-gray-700 italic bg-amber-50/60 p-3 rounded-lg border border-amber-100">
                              <span className="font-bold not-italic text-amber-900 block mb-0.5">Cover Letter:</span>
                              "{app.coverLetter}"
                            </div>
                          )}

                          {/* Resume & Notes Actions */}
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                            {app.resumeUrl ? (
                              <a
                                href={app.resumeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2557a7] hover:underline"
                              >
                                <FileText className="w-4 h-4" />
                                View Resume ({app.resumeOriginalName || 'Document.pdf'})
                              </a>
                            ) : (
                              <span className="text-gray-400">No external resume attached</span>
                            )}

                            <span className="text-gray-400">
                              Applied on {new Date(app.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 border border-gray-200 text-center text-gray-500">
                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="font-bold text-gray-700">Select a job from the left to manage candidates</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
