import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { JobSearchHero } from '../components/JobSearchHero';
import { JobFilterBar } from '../components/JobFilterBar';
import { JobCard } from '../components/JobCard';
import { JobDetailPane } from '../components/JobDetailPane';
import { ApplyModal } from '../components/ApplyModal';
import { Briefcase, Search, Sparkles, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

export const HomePage = () => {
  const { user, openAuthModal } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Search State
  const [what, setWhat] = useState('');
  const [where, setWhere] = useState('');

  // Filters State
  const [filters, setFilters] = useState({
    datePosted: 'all',
    locationType: 'All',
    jobType: 'All',
    experienceLevel: 'All',
    minSalary: '0',
    sort: 'date',
  });

  const [jobs, setJobs] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // Application & Saved State
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [appliedJobIds, setAppliedJobIds] = useState(new Set());
  const [savedJobIds, setSavedJobIds] = useState(new Set());

  // Fetch jobs
  const fetchJobs = async (page = 1) => {
    setLoading(true);
    try {
      const params = {
        what: what.trim() || undefined,
        where: where.trim() || undefined,
        datePosted: filters.datePosted !== 'all' ? filters.datePosted : undefined,
        locationType: filters.locationType !== 'All' ? filters.locationType : undefined,
        jobType: filters.jobType !== 'All' ? filters.jobType : undefined,
        experienceLevel: filters.experienceLevel !== 'All' ? filters.experienceLevel : undefined,
        minSalary: filters.minSalary !== '0' ? filters.minSalary : undefined,
        sort: filters.sort,
        page,
        limit: 10,
      };

      const res = await api.get('/jobs', { params });
      if (res.data.success) {
        setJobs(res.data.jobs);
        setTotalJobs(res.data.totalJobs);
        setTotalPages(res.data.totalPages);
        setCurrentPage(res.data.currentPage);

        // Update selected job
        if (res.data.jobs.length > 0) {
          // If previous selection still exists in new results, keep it, else select first
          const stillThere = res.data.jobs.find((j) => selectedJob && j._id === selectedJob._id);
          setSelectedJob(stillThere || res.data.jobs[0]);
        } else {
          setSelectedJob(null);
        }
      }
    } catch (error) {
      console.error('Fetch jobs error:', error);
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  // Fetch user applications to mark applied jobs
  useEffect(() => {
    const fetchUserApps = async () => {
      if (user && user.role === 'seeker') {
        try {
          const res = await api.get('/applications/my-applications');
          if (res.data.success) {
            const ids = new Set(res.data.applications.map((a) => a.job?._id || a.job));
            setAppliedJobIds(ids);
          }
        } catch (e) {
          // Ignore
        }
      }
    };
    fetchUserApps();
  }, [user]);

  // Initial and reactive fetch
  useEffect(() => {
    fetchJobs(1);
  }, [filters]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchJobs(1);
  };

  const handleQuickTag = (tag) => {
    if (tag.toLowerCase() === 'remote') {
      setWhere('Remote');
    } else {
      setWhat(tag);
    }
    setTimeout(() => {
      handleSearch();
    }, 50);
  };

  const handleResetFilters = () => {
    setFilters({
      datePosted: 'all',
      locationType: 'All',
      jobType: 'All',
      experienceLevel: 'All',
      minSalary: '0',
      sort: 'date',
    });
    setWhat('');
    setWhere('');
  };

  const handleToggleSave = async (jobId) => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    try {
      const res = await api.post(`/saved-jobs/${jobId}`);
      if (res.data.success) {
        if (res.data.saved) {
          toast.success('🎉 Job saved! Good luck with your application!', {
            duration: 4000,
            style: { background: '#1d4ed8', color: '#fff', fontWeight: '600' },
            icon: '💾',
          });
        } else {
          toast('Job removed from saved list.', { icon: '🗑️' });
        }
        setJobs((prev) =>
          prev.map((j) => (j._id === jobId ? { ...j, isSaved: res.data.saved } : j))
        );
        if (selectedJob && selectedJob._id === jobId) {
          setSelectedJob((prev) => ({ ...prev, isSaved: res.data.saved }));
        }
      }
    } catch (e) {
      toast.error('Failed to save job');
    }
  };

  const handleApplyClick = (job) => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    setSelectedJob(job);
    setIsApplyModalOpen(true);
  };

  const handleApplicationSuccess = (jobId) => {
    setAppliedJobIds((prev) => new Set([...prev, jobId]));
  };

  return (
    <div className="min-h-screen bg-[#f3f2f1] flex flex-col">
      {/* Search Bar Hero */}
      <JobSearchHero
        what={what}
        setWhat={setWhat}
        where={where}
        setWhere={setWhere}
        onSearch={handleSearch}
        onQuickTagClick={handleQuickTag}
      />

      {/* Filter Chips Bar */}
      <JobFilterBar
        filters={filters}
        setFilters={setFilters}
        onApplyFilters={() => fetchJobs(1)}
        onResetFilters={handleResetFilters}
        totalJobs={totalJobs}
      />

      {/* Main 2-Column Split View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-gray-200 animate-pulse space-y-3">
                  <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                </div>
              ))}
            </div>
            <div className="hidden lg:block lg:col-span-7">
              <div className="bg-white rounded-2xl p-8 border border-gray-200 animate-pulse h-96"></div>
            </div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-gray-200 text-center max-w-2xl mx-auto my-12 shadow-xs">
            <Search className="w-14 h-14 mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-gray-900">No jobs found matching your criteria</h2>
            <p className="text-sm text-gray-600 mt-2">
              Try adjusting your search keywords, clearing location filters, or resetting your filter options.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Job Cards List */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-3.5">
                {jobs.map((job) => (
                  <JobCard
                    key={job._id}
                    job={job}
                    isSelected={selectedJob?._id === job._id}
                    onSelect={(j) => setSelectedJob(j)}
                    onToggleSave={handleToggleSave}
                    isSaved={job.isSaved}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pt-4 flex items-center justify-between border-t border-gray-200">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => fetchJobs(currentPage - 1)}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-white text-sm font-semibold flex items-center gap-1 text-gray-700"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>
                  <span className="text-xs font-bold text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => fetchJobs(currentPage + 1)}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-white text-sm font-semibold flex items-center gap-1 text-gray-700"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Sticky Detail Pane */}
            <div className="hidden lg:block lg:col-span-7 self-stretch">
              <JobDetailPane
                job={selectedJob}
                onApplyClick={handleApplyClick}
                onToggleSave={handleToggleSave}
                isSaved={selectedJob?.isSaved}
                hasApplied={selectedJob ? appliedJobIds.has(selectedJob._id) : false}
              />
            </div>
          </div>
        )}
      </main>

      {/* Application Modal */}
      {selectedJob && (
        <ApplyModal
          job={selectedJob}
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
          onSuccess={handleApplicationSuccess}
        />
      )}
    </div>
  );
};
