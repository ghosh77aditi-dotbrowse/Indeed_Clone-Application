import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#d4d2d0] mt-16 text-sm text-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Explore Indeed</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-[#2557a7]">Career Explorer</Link></li>
              <li><Link to="/salaries" className="hover:text-[#2557a7]">Browse Salaries</Link></li>
              <li><Link to="/companies" className="hover:text-[#2557a7]">Browse Companies</Link></li>
              <li><Link to="/" className="hover:text-[#2557a7]">Countries & Regions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">Employers</h4>
            <ul className="space-y-2">
              <li><Link to="/employer/post-job" className="hover:text-[#2557a7]">Post a Job</Link></li>
              <li><Link to="/employer/dashboard" className="hover:text-[#2557a7]">Employer Dashboard</Link></li>
              <li><Link to="/employer/post-job" className="hover:text-[#2557a7]">Hiring Solutions</Link></li>
              <li><Link to="/employer/dashboard" className="hover:text-[#2557a7]">Candidate Sourcing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">About</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-[#2557a7]">About Indeed Clone</a></li>
              <li><a href="#help" className="hover:text-[#2557a7]">Help Center</a></li>
              <li><a href="#privacy" className="hover:text-[#2557a7]">Privacy Center</a></li>
              <li><a href="#terms" className="hover:text-[#2557a7]">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">Indeed Clone Tech</h4>
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">
              Engineered with React 18, Tailwind CSS, Express.js REST API, and MongoDB Database.
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700">
                100% Production Ready
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#2557a7] text-base">indeed</span>
            <span>© 2026 Indeed Clone Inc. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <a href="#terms" className="hover:underline">Terms</a>
            <a href="#cookies" className="hover:underline">Cookies</a>
            <a href="#accessibility" className="hover:underline">Accessibility at Indeed</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
