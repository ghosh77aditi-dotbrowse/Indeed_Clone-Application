import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Briefcase,
  Bookmark,
  FileText,
  User,
  LogOut,
  ChevronDown,
  Building2,
  PlusCircle,
  TrendingUp,
  Search,
  Sparkles,
  Menu,
  X,
  BookOpen,
  ArrowRightLeft,
  FileCode2,
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout, openAuthModal, quickDemoLogin } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white border-b border-[#d4d2d0] sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand Logo & Navigation links */}
          <div className="flex items-center space-x-6">
            <Link to="/" className="flex items-center gap-1.5 group">
              <span className="text-2xl font-black tracking-tight text-[#2557a7] group-hover:text-[#164081] transition-colors">
                indeed
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#2557a7] group-hover:bg-[#164081] transition-colors inline-block mb-1"></span>
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 ml-1">
                Clone
              </span>
            </Link>

            {/* Desktop Navigation links */}
            <nav className="hidden lg:flex space-x-1">
              <Link
                to="/"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/')
                    ? 'text-[#2557a7] font-semibold border-b-2 border-[#2557a7] rounded-none'
                    : 'text-[#2d2d2d] hover:bg-gray-100'
                }`}
              >
                Find jobs
              </Link>
              <Link
                to="/companies"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/companies')
                    ? 'text-[#2557a7] font-semibold border-b-2 border-[#2557a7] rounded-none'
                    : 'text-[#2d2d2d] hover:bg-gray-100'
                }`}
              >
                Company reviews
              </Link>
              <Link
                to="/companies/compare"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/companies/compare')
                    ? 'text-[#2557a7] font-semibold border-b-2 border-[#2557a7] rounded-none'
                    : 'text-[#2d2d2d] hover:bg-gray-100'
                }`}
              >
                Compare
              </Link>
              <Link
                to="/salaries"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/salaries')
                    ? 'text-[#2557a7] font-semibold border-b-2 border-[#2557a7] rounded-none'
                    : 'text-[#2d2d2d] hover:bg-gray-100'
                }`}
              >
                Salary guide
              </Link>
              <Link
                to="/resume-builder"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-1 ${
                  isActive('/resume-builder')
                    ? 'text-[#2557a7] font-semibold border-b-2 border-[#2557a7] rounded-none'
                    : 'text-[#2d2d2d] hover:bg-gray-100'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Resume Builder
              </Link>
              <Link
                to="/interview-prep"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive('/interview-prep')
                    ? 'text-[#2557a7] font-semibold border-b-2 border-[#2557a7] rounded-none'
                    : 'text-[#2d2d2d] hover:bg-gray-100'
                }`}
              >
                Interview Prep
              </Link>
            </nav>
          </div>

          {/* Right: Actions & User Profile */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Quick Demo Selector for instant testing */}
            {!user && (
              <div className="flex items-center space-x-2 mr-1">
                <button
                  onClick={() => quickDemoLogin('seeker')}
                  className="text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1.5 rounded-full flex items-center gap-1 border border-blue-200 transition-colors"
                  title="Test as Aditi Ghosh (Job Seeker)"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Demo Seeker
                </button>
                <button
                  onClick={() => quickDemoLogin('employer')}
                  className="text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 rounded-full flex items-center gap-1 border border-emerald-200 transition-colors"
                  title="Test as Sarah Jenkins (Stripe Recruiter)"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  Demo Employer
                </button>
              </div>
            )}

            {user ? (
              <div className="flex items-center space-x-3">
                {/* Seeker Quick Links */}
                {user.role === 'seeker' && (
                  <>
                    <Link
                      to="/saved-jobs"
                      className="p-2 text-gray-600 hover:text-[#2557a7] hover:bg-gray-100 rounded-full transition-colors relative"
                      title="Saved jobs"
                    >
                      <Bookmark className="w-5 h-5" />
                    </Link>
                    <Link
                      to="/my-applications"
                      className="p-2 text-gray-600 hover:text-[#2557a7] hover:bg-gray-100 rounded-full transition-colors relative"
                      title="My applications"
                    >
                      <FileText className="w-5 h-5" />
                    </Link>
                  </>
                )}

                {/* Employer Portal link */}
                {user.role === 'employer' ? (
                  <>
                    <Link
                      to="/employer/dashboard"
                      className="text-sm font-semibold text-gray-700 hover:text-[#2557a7] px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors flex items-center gap-1.5"
                    >
                      <Briefcase className="w-4 h-4 text-[#2557a7]" />
                      Employer Hub
                    </Link>
                    <Link
                      to="/employer/post-job"
                      className="bg-[#2557a7] hover:bg-[#164081] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Post a Job
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/employer/post-job"
                    className="text-sm font-semibold text-[#2557a7] hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-[#2557a7] transition-colors"
                  >
                    Employers / Post Job
                  </Link>
                )}

                {/* User Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center space-x-2 p-1.5 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#2557a7] text-white font-bold flex items-center justify-center text-sm ring-2 ring-blue-100">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        user.name.charAt(0).toUpperCase()
                      )}
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>

                  {/* Dropdown Menu */}
                  {dropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in slide-in-from-top-2"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        <span className="inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider bg-blue-100 text-blue-800">
                          {user.role === 'employer' ? 'Employer / Recruiter' : 'Job Seeker'}
                        </span>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/profile"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <User className="w-4 h-4 mr-3 text-gray-400" />
                          Profile & CV
                        </Link>

                        <Link
                          to="/resume-builder"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Sparkles className="w-4 h-4 mr-3 text-[#2557a7]" />
                          ATS Resume Builder
                        </Link>

                        {user.role === 'seeker' ? (
                          <>
                            <Link
                              to="/my-applications"
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <FileText className="w-4 h-4 mr-3 text-gray-400" />
                              My Applications
                            </Link>
                            <Link
                              to="/saved-jobs"
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Bookmark className="w-4 h-4 mr-3 text-gray-400" />
                              Saved Jobs
                            </Link>
                          </>
                        ) : (
                          <>
                            <Link
                              to="/employer/dashboard"
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Briefcase className="w-4 h-4 mr-3 text-gray-400" />
                              Employer Dashboard
                            </Link>
                            <Link
                              to="/employer/post-job"
                              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <PlusCircle className="w-4 h-4 mr-3 text-gray-400" />
                              Post a Job
                            </Link>
                          </>
                        )}
                      </div>

                      <div className="border-t border-gray-100 pt-1">
                        <button
                          onClick={logout}
                          className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <LogOut className="w-4 h-4 mr-3 text-red-400" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => openAuthModal('login')}
                  className="text-sm font-semibold text-[#2557a7] hover:text-[#164081] px-3 py-2 rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  Sign in
                </button>
                <div className="h-6 w-px bg-gray-200"></div>
                <Link
                  to="/employer/post-job"
                  className="text-sm font-semibold text-[#2d2d2d] hover:text-[#2557a7] transition-colors"
                >
                  Employers / Post Job
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden items-center space-x-2">
            {!user && (
              <button
                onClick={() => openAuthModal('login')}
                className="text-xs font-semibold text-[#2557a7] bg-blue-50 px-3 py-1.5 rounded-md"
              >
                Sign In
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 pt-2 pb-6 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50"
          >
            Find jobs
          </Link>
          <Link
            to="/companies"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50"
          >
            Company reviews
          </Link>
          <Link
            to="/companies/compare"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50"
          >
            Compare Companies
          </Link>
          <Link
            to="/salaries"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50"
          >
            Salary guide
          </Link>
          <Link
            to="/resume-builder"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-[#2557a7] hover:bg-blue-50"
          >
            ⚡ ATS Resume Builder
          </Link>
          <Link
            to="/interview-prep"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50"
          >
            Interview Prep Guide
          </Link>

          {user ? (
            <div className="pt-4 border-t border-gray-100 space-y-2">
              <div className="px-3 py-1 text-xs text-gray-500 font-semibold">
                Signed in as {user.name} ({user.role})
              </div>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                Profile & CV
              </Link>
              {user.role === 'seeker' ? (
                <>
                  <Link
                    to="/my-applications"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    My Applications
                  </Link>
                  <Link
                    to="/saved-jobs"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Saved Jobs
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/employer/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Employer Dashboard
                  </Link>
                  <Link
                    to="/employer/post-job"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Post a Job
                  </Link>
                </>
              )}
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-gray-100 space-y-2">
              <button
                onClick={() => {
                  quickDemoLogin('seeker');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-blue-700 bg-blue-50"
              >
                ⚡ Quick Demo: Job Seeker
              </button>
              <button
                onClick={() => {
                  quickDemoLogin('employer');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-emerald-700 bg-emerald-50"
              >
                ⚡ Quick Demo: Employer
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
