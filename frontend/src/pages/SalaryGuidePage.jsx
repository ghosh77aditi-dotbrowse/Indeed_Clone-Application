import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  TrendingUp,
  Search,
  DollarSign,
  Building2,
  Briefcase,
  ChevronRight,
  Sparkles,
  Calculator,
  MapPin,
  Award,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const SalaryGuidePage = () => {
  const [salaries, setSalaries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Interactive Calculator State
  const [calcRole, setCalcRole] = useState('Full Stack Software Engineer');
  const [calcLevel, setCalcLevel] = useState('Senior');
  const [calcLocation, setCalcLocation] = useState('Kolkata, West Bengal');

  const fetchSalaries = async () => {
    setLoading(true);
    try {
      const res = await api.get('/salaries', {
        params: { role: searchTerm.trim() || undefined },
      });
      if (res.data.success) {
        setSalaries(res.data.salaries);
      }
    } catch (err) {
      toast.error('Failed to load salary insights');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalaries();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchSalaries();
  };

  // Dynamic salary computation for calculator
  const calculateEstimatedSalary = () => {
    let base = 11205000;
    if (calcRole.includes('Machine Learning') || calcRole.includes('AI')) base = 13695000;
    if (calcRole.includes('Frontend')) base = 10375000;
    if (calcRole.includes('Backend')) base = 12035000;
    if (calcRole.includes('Product Manager')) base = 12450000;
    if (calcRole.includes('Product Designer')) base = 10790000;
    if (calcRole.includes('DevOps')) base = 12284000;

    // Seniority multiplier
    let levelMult = 1.0;
    if (calcLevel === 'Entry') levelMult = 0.7;
    if (calcLevel === 'Mid') levelMult = 0.9;
    if (calcLevel === 'Senior') levelMult = 1.15;
    if (calcLevel === 'Lead') levelMult = 1.35;

    // Location multiplier
    let locMult = 1.0;
    if (calcLocation.includes('Bengaluru') || calcLocation.includes('Mumbai')) locMult = 1.15;
    if (calcLocation.includes('Delhi') || calcLocation.includes('Hyderabad')) locMult = 1.08;
    if (calcLocation.includes('Kolkata') || calcLocation.includes('Pune')) locMult = 0.98;

    const median = Math.round((base * levelMult * locMult) / 1000) * 1000;
    const p25 = Math.round((median * 0.82) / 1000) * 1000;
    const p75 = Math.round((median * 1.18) / 1000) * 1000;
    const p90 = Math.round((median * 1.35) / 1000) * 1000;

    return { p25, median, p75, p90 };
  };

  const calculatedSalaries = calculateEstimatedSalary();

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-8 md:p-12 text-white shadow-lg mb-8">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              Indeed Compensation Intelligence
            </span>
            <h1 className="text-3xl md:text-4xl font-black leading-tight">
              Know how much you should get paid
            </h1>
            <p className="text-sm md:text-base text-emerald-100 mt-2">
              Explore competitive salary benchmarks, highest paying companies, and market rates across top tech & business careers.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 bg-white rounded-xl flex items-center px-4 py-2.5 text-gray-900 shadow-sm">
                <Search className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Job title (e.g. Software Engineer, React Developer)"
                  className="w-full text-sm font-semibold text-gray-900 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-gray-900 hover:bg-black text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors shadow-sm"
              >
                Search Salaries
              </button>
            </form>
          </div>
        </div>

        {/* Interactive Salary Calculator Widget */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Calculator className="w-5 h-5 text-emerald-700" />
            <h2 className="text-lg font-bold text-gray-900">
              Personalized Compensation & Percentile Calculator
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Target Role</label>
              <select
                value={calcRole}
                onChange={(e) => setCalcRole(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Full Stack Software Engineer">Full Stack Software Engineer</option>
                <option value="Frontend React Developer">Frontend React Developer</option>
                <option value="Senior Backend Engineer (Node/Go)">Senior Backend Engineer</option>
                <option value="Machine Learning Research Engineer">Machine Learning / AI Engineer</option>
                <option value="Product Designer (UI/UX)">Product Designer (UI/UX)</option>
                <option value="Senior Product Manager">Senior Product Manager</option>
                <option value="DevOps & Cloud Infrastructure Engineer">DevOps & Cloud Engineer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Seniority Level</label>
              <select
                value={calcLevel}
                onChange={(e) => setCalcLevel(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Entry">Entry Level (0-2 yrs)</option>
                <option value="Mid">Mid Level (3-5 yrs)</option>
                <option value="Senior">Senior Level (5-8 yrs)</option>
                <option value="Lead">Lead / Staff (8+ yrs)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Location</label>
              <select
                value={calcLocation}
                onChange={(e) => setCalcLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Kolkata, West Bengal">Kolkata, West Bengal</option>
                <option value="Bengaluru, Karnataka">Bengaluru, Karnataka</option>
                <option value="Mumbai, Maharashtra">Mumbai, Maharashtra</option>
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Hyderabad, Telangana">Hyderabad, Telangana</option>
                <option value="Pune, Maharashtra">Pune, Maharashtra</option>
                <option value="Remote">Remote (India)</option>
              </select>
            </div>
          </div>

          {/* Percentile Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-center">
              <span className="text-[11px] font-bold text-gray-500 uppercase">25th Percentile</span>
              <p className="text-xl font-black text-gray-800 mt-1">₹{calculatedSalaries.p25.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Starting market rate</p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-center shadow-xs">
              <span className="text-[11px] font-black text-emerald-800 uppercase">Market Median (50th)</span>
              <p className="text-2xl font-black text-emerald-900 mt-1">₹{calculatedSalaries.median.toLocaleString()}</p>
              <p className="text-[10px] text-emerald-700 font-bold mt-0.5">Average benchmark</p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-center">
              <span className="text-[11px] font-bold text-gray-500 uppercase">75th Percentile</span>
              <p className="text-xl font-black text-gray-800 mt-1">₹{calculatedSalaries.p75.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Top-tier tier companies</p>
            </div>

            <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-center">
              <span className="text-[11px] font-bold text-purple-700 uppercase">90th Percentile</span>
              <p className="text-xl font-black text-purple-900 mt-1">₹{calculatedSalaries.p90.toLocaleString()}</p>
              <p className="text-[10px] text-purple-600 mt-0.5">Top of market (Big Tech)</p>
            </div>
          </div>
        </div>

        {/* Salaries Benchmark List */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">Industry Benchmark Roles</h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 animate-pulse h-64"></div>
            ))}
          </div>
        ) : salaries.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
            <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800">No salary data found</h3>
            <p className="text-xs text-gray-500 mt-1">Try searching for a different job title or keyword.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {salaries.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-xs hover:border-[#2557a7] transition-all space-y-5"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#2557a7] uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2">{item.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">Based on {item.sampleSize}</p>
                </div>

                {/* Main Average Salary Banner */}
                <div className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-800 uppercase">Average Base Salary</span>
                    <p className="text-2xl font-black text-emerald-900 mt-0.5">
                      ₹{item.averageSalary.toLocaleString()}
                      <span className="text-xs font-normal text-emerald-700"> / year</span>
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <span className="text-gray-500 block">Salary Range</span>
                    <span className="font-bold text-gray-800">
                      ₹{(item.minSalary / 100000).toFixed(1)}L - ₹{(item.maxSalary / 100000).toFixed(1)}L
                    </span>
                  </div>
                </div>

                {/* Top Paying Companies */}
                {item.topCompanies && item.topCompanies.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-gray-700 uppercase mb-2">
                      Top Paying Companies for this role:
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {item.topCompanies.map((c, i) => (
                        <div key={i} className="bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-xs flex justify-between">
                          <span className="font-semibold text-gray-800">{c.name}</span>
                          <span className="font-bold text-[#2557a7]">₹{(c.avg / 100000).toFixed(1)}L</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Common Skills */}
                {item.commonSkills && (
                  <div className="pt-2">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1.5">Common High-Paying Skills:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.commonSkills.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[11px] font-medium bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-md">
                          {skill}
                        </span>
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
