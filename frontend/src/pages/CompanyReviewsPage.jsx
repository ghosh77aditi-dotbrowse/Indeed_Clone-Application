import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import {
  Building2,
  Star,
  Search,
  MapPin,
  Users,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const CompanyReviewsPage = () => {
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const params = {
        q: searchTerm.trim() || undefined,
        industry: industryFilter !== 'All' ? industryFilter : undefined,
      };
      const res = await api.get('/companies', { params });
      if (res.data.success) {
        setCompanies(res.data.companies);
      }
    } catch (err) {
      toast.error('Failed to load companies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [industryFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCompanies();
  };

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-[#003a9b] to-[#2557a7] rounded-3xl p-8 md:p-12 text-white shadow-lg mb-8">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              Company Insights & Reviews
            </span>
            <h1 className="text-3xl md:text-4xl font-black leading-tight">
              Find great places to work
            </h1>
            <p className="text-sm md:text-base text-blue-100 mt-2">
              Discover ratings, company culture, salaries, and real employee reviews from thousands of top employers.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 bg-white rounded-xl flex items-center px-4 py-2.5 text-gray-900 shadow-sm">
                <Search className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Company name or keyword"
                  className="w-full text-sm font-semibold text-gray-900 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-gray-900 hover:bg-black text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors shadow-sm"
              >
                Find Companies
              </button>
            </form>
          </div>
        </div>

        {/* Industry Filter Pills */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="font-bold text-gray-500 shrink-0">Filter by:</span>
          {['All', 'Financial Technology / SaaS', 'Internet & Cloud Technology', 'Hospitality & Travel Tech', 'Design Software & Collaboration', 'Artificial Intelligence & Research', 'E-Commerce Platform'].map((ind) => (
            <button
              key={ind}
              onClick={() => setIndustryFilter(ind)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full font-semibold border transition-all ${
                industryFilter === ind
                  ? 'bg-[#2557a7] text-white border-[#2557a7]'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Companies Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 animate-pulse h-64"></div>
            ))}
          </div>
        ) : companies.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800">No companies found</h3>
            <p className="text-xs text-gray-500 mt-1">Try clearing your search query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <Link
                key={company._id}
                to={`/companies/${company._id}`}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md hover:border-[#2557a7] transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Banner / Header */}
                  <div className="h-24 bg-gradient-to-r from-blue-900 to-indigo-800 relative">
                    {company.banner && (
                      <img
                        src={company.banner}
                        alt={company.name}
                        className="w-full h-full object-cover opacity-60"
                      />
                    )}
                    <div className="absolute -bottom-5 left-5">
                      {company.logo ? (
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-sm bg-white"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-white border-2 border-white text-[#2557a7] font-bold flex items-center justify-center text-lg shadow-sm">
                          {company.name.charAt(0)}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="pt-8 p-5">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#2557a7] transition-colors">
                      {company.name}
                    </h3>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">{company.industry}</p>

                    {/* Star Rating Badge */}
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-xs font-bold text-amber-800">
                        <span>{company.rating.toFixed(1)}</span>
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      </div>
                      <span className="text-xs text-gray-500">{company.reviewCount} reviews</span>
                    </div>

                    <p className="text-xs text-gray-600 mt-3 line-clamp-2 leading-relaxed">
                      {company.about || 'A leading organization providing innovative career opportunities.'}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-3.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#2557a7]">
                  <span>Explore open roles & reviews</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
