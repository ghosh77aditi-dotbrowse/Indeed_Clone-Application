import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import {
  Building2,
  Star,
  Check,
  X,
  ExternalLink,
  Briefcase,
  TrendingUp,
  Award,
  ChevronRight,
  ArrowRightLeft,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const CompanyComparePage = () => {
  const [companies, setCompanies] = useState([]);
  const [companyAId, setCompanyAId] = useState('');
  const [companyBId, setCompanyBId] = useState('');
  const [companyA, setCompanyA] = useState(null);
  const [companyB, setCompanyB] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCompanies = async () => {
      setLoading(true);
      try {
        const res = await api.get('/companies');
        if (res.data.success && res.data.companies.length >= 2) {
          setCompanies(res.data.companies);
          setCompanyAId(res.data.companies[0]._id);
          setCompanyBId(res.data.companies[1]._id);
          setCompanyA(res.data.companies[0]);
          setCompanyB(res.data.companies[1]);
        }
      } catch (err) {
        toast.error('Failed to load companies for comparison');
      } finally {
        setLoading(false);
      }
    };

    loadCompanies();
  }, []);

  const handleSelectA = (id) => {
    setCompanyAId(id);
    const found = companies.find((c) => c._id === id);
    setCompanyA(found || null);
  };

  const handleSelectB = (id) => {
    setCompanyBId(id);
    const found = companies.find((c) => c._id === id);
    setCompanyB(found || null);
  };

  const setPreset = (nameA, nameB) => {
    const foundA = companies.find((c) => c.name.toLowerCase() === nameA.toLowerCase());
    const foundB = companies.find((c) => c.name.toLowerCase() === nameB.toLowerCase());
    if (foundA && foundB) {
      setCompanyAId(foundA._id);
      setCompanyBId(foundB._id);
      setCompanyA(foundA);
      setCompanyB(foundB);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f3f2f1] flex items-center justify-center">
        <p className="font-bold text-gray-600">Loading comparison tool...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-6">
          <span className="text-xs font-bold text-[#2557a7] uppercase tracking-wider">
            Employer Intelligence
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 mt-1">
            Compare Companies Side-by-Side
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Evaluate culture, salaries, work-life balance, and employee ratings between top employers.
          </p>

          {/* Quick Presets */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="font-bold text-gray-500 shrink-0">Popular comparisons:</span>
            <button
              onClick={() => setPreset('Stripe', 'Google')}
              className="px-3 py-1 bg-gray-100 hover:bg-blue-50 hover:text-[#2557a7] rounded-full font-semibold border transition-colors shrink-0"
            >
              Stripe vs Google
            </button>
            <button
              onClick={() => setPreset('Figma', 'Airbnb')}
              className="px-3 py-1 bg-gray-100 hover:bg-blue-50 hover:text-[#2557a7] rounded-full font-semibold border transition-colors shrink-0"
            >
              Figma vs Airbnb
            </button>
            <button
              onClick={() => setPreset('Microsoft', 'Datadog')}
              className="px-3 py-1 bg-gray-100 hover:bg-blue-50 hover:text-[#2557a7] rounded-full font-semibold border transition-colors shrink-0"
            >
              Microsoft vs Datadog
            </button>
          </div>
        </div>

        {/* Company Selector Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">
              Select Company 1
            </label>
            <select
              value={companyAId}
              onChange={(e) => handleSelectA(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm font-bold text-gray-900 bg-white focus:ring-2 focus:ring-[#2557a7]"
            >
              {companies.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} ({c.industry})
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">
              Select Company 2
            </label>
            <select
              value={companyBId}
              onChange={(e) => handleSelectB(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm font-bold text-gray-900 bg-white focus:ring-2 focus:ring-[#2557a7]"
            >
              {companies.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} ({c.industry})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-Side Comparison Matrix */}
        {companyA && companyB && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Headers Row */}
            <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50/50">
              <div className="p-6 border-r border-gray-200 text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
                {companyA.logo ? (
                  <img
                    src={companyA.logo}
                    alt={companyA.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-gray-200 shadow-xs shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 text-[#2557a7] font-black text-2xl flex items-center justify-center shrink-0">
                    {companyA.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-black text-gray-900">{companyA.name}</h2>
                  <p className="text-xs text-gray-500 font-semibold">{companyA.industry}</p>
                  <Link
                    to={`/companies/${companyA._id}`}
                    className="text-xs font-bold text-[#2557a7] hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    View profile <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="p-6 text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
                {companyB.logo ? (
                  <img
                    src={companyB.logo}
                    alt={companyB.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-gray-200 shadow-xs shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 font-black text-2xl flex items-center justify-center shrink-0">
                    {companyB.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-black text-gray-900">{companyB.name}</h2>
                  <p className="text-xs text-gray-500 font-semibold">{companyB.industry}</p>
                  <Link
                    to={`/companies/${companyB._id}`}
                    className="text-xs font-bold text-[#2557a7] hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    View profile <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Metric Rows */}
            <div className="divide-y divide-gray-100 text-xs">
              {/* Overall Rating */}
              <div className="p-4 bg-gray-50/80 font-bold text-gray-700 text-center uppercase tracking-wider text-[11px]">
                Overall Employee Rating
              </div>
              <div className="grid grid-cols-2 p-5 text-center">
                <div className="border-r border-gray-100 flex flex-col items-center">
                  <span className="text-3xl font-black text-gray-900">{companyA.rating.toFixed(1)}</span>
                  <div className="flex text-amber-400 mt-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1">{companyA.reviewCount} employee reviews</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-black text-gray-900">{companyB.rating.toFixed(1)}</span>
                  <div className="flex text-amber-400 mt-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1">{companyB.reviewCount} employee reviews</span>
                </div>
              </div>

              {/* Work-Life Balance */}
              <div className="p-3 bg-gray-50 font-bold text-gray-700 text-center uppercase tracking-wider text-[11px]">
                Work-Life Balance Rating
              </div>
              <div className="grid grid-cols-2 p-4 text-center font-bold text-sm">
                <div className="border-r border-gray-100 text-emerald-700">{companyA.workLifeRating || 4.3} ★</div>
                <div className="text-emerald-700">{companyB.workLifeRating || 4.2} ★</div>
              </div>

              {/* Pay & Benefits */}
              <div className="p-3 bg-gray-50 font-bold text-gray-700 text-center uppercase tracking-wider text-[11px]">
                Pay & Benefits Rating
              </div>
              <div className="grid grid-cols-2 p-4 text-center font-bold text-sm">
                <div className="border-r border-gray-100 text-[#2557a7]">{companyA.payRating || 4.8} ★</div>
                <div className="text-[#2557a7]">{companyB.payRating || 4.5} ★</div>
              </div>

              {/* Culture */}
              <div className="p-3 bg-gray-50 font-bold text-gray-700 text-center uppercase tracking-wider text-[11px]">
                Culture & Values
              </div>
              <div className="grid grid-cols-2 p-4 text-center font-bold text-sm">
                <div className="border-r border-gray-100 text-purple-700">{companyA.cultureRating || 4.6} ★</div>
                <div className="text-purple-700">{companyB.cultureRating || 4.4} ★</div>
              </div>

              {/* Company Info */}
              <div className="p-3 bg-gray-50 font-bold text-gray-700 text-center uppercase tracking-wider text-[11px]">
                Company Size & Headquarters
              </div>
              <div className="grid grid-cols-2 p-4 text-center text-xs">
                <div className="border-r border-gray-100 space-y-1">
                  <p className="font-bold text-gray-900">{companyA.headquarters}</p>
                  <p className="text-gray-500">{companyA.employeeCount}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-gray-900">{companyB.headquarters}</p>
                  <p className="text-gray-500">{companyB.employeeCount}</p>
                </div>
              </div>

              {/* Perks Comparison */}
              <div className="p-3 bg-gray-50 font-bold text-gray-700 text-center uppercase tracking-wider text-[11px]">
                Top Benefits & Perks
              </div>
              <div className="grid grid-cols-2 p-5 text-xs">
                <div className="border-r border-gray-100 pr-4 space-y-2">
                  {companyA.perks?.map((p, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-gray-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
                <div className="pl-4 space-y-2">
                  {companyB.perks?.map((p, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-gray-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
