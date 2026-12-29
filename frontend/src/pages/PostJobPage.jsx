import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Briefcase,
  DollarSign,
  MapPin,
  Building2,
  CheckCircle2,
  Plus,
  Trash2,
  Zap,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const PostJobPage = () => {
  const { user, openAuthModal, quickDemoLogin } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    companyName: user?.companyName || '',
    companyLogo: '',
    location: user?.location || 'Kolkata, West Bengal',
    locationType: 'Remote',
    jobType: 'Full-time',
    experienceLevel: 'Mid Level',
    salaryMin: '1200000',
    salaryMax: '2000000',
    salaryPeriod: 'year',
    currency: '₹',
    shiftAndSchedule: 'Monday to Friday, 8 hour shift',
    description: '',
    qualificationsText: '',
    responsibilitiesText: '',
    benefitsList: ['Health insurance', 'Provident Fund (PF)', 'Remote work flexibility', 'Paid time off'],
    screeningQuestions: [
      { question: 'How many years of relevant experience do you have in this field?', required: true, expectedType: 'number' },
      { question: 'Are you legally authorized to work in India?', required: true, expectedType: 'yes_no' },
    ],
    urgentlyHiring: true,
    easilyApply: true,
    tagsText: 'React, Node.js, TypeScript',
  });

  const [customBenefit, setCustomBenefit] = useState('');

  const addBenefit = () => {
    if (customBenefit.trim()) {
      setFormData({
        ...formData,
        benefitsList: [...formData.benefitsList, customBenefit.trim()],
      });
      setCustomBenefit('');
    }
  };

  const removeBenefit = (index) => {
    setFormData({
      ...formData,
      benefitsList: formData.benefitsList.filter((_, i) => i !== index),
    });
  };

  const addScreeningQuestion = () => {
    setFormData({
      ...formData,
      screeningQuestions: [
        ...formData.screeningQuestions,
        { question: '', required: true, expectedType: 'text' },
      ],
    });
  };

  const updateQuestion = (index, field, value) => {
    const updated = [...formData.screeningQuestions];
    updated[index][field] = value;
    setFormData({ ...formData, screeningQuestions: updated });
  };

  const removeQuestion = (index) => {
    setFormData({
      ...formData,
      screeningQuestions: formData.screeningQuestions.filter((_, i) => i !== index),
    });
  };

  const handleSubmitJob = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error('Please sign in or use demo employer to publish this job.');
      openAuthModal('login');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: formData.title,
        companyName: formData.companyName || user.companyName || 'Featured Tech Employer',
        companyLogo: formData.companyLogo,
        location: formData.location,
        locationType: formData.locationType,
        jobType: formData.jobType,
        experienceLevel: formData.experienceLevel,
        salaryMin: Number(formData.salaryMin) || 0,
        salaryMax: Number(formData.salaryMax) || 0,
        salaryPeriod: formData.salaryPeriod,
        currency: formData.currency,
        shiftAndSchedule: formData.shiftAndSchedule,
        description: formData.description,
        qualifications: formData.qualificationsText
          .split('\n')
          .map((q) => q.trim())
          .filter(Boolean),
        responsibilities: formData.responsibilitiesText
          .split('\n')
          .map((r) => r.trim())
          .filter(Boolean),
        benefits: formData.benefitsList,
        screeningQuestions: formData.screeningQuestions.filter((q) => q.question.trim() !== ''),
        urgentlyHiring: formData.urgentlyHiring,
        easilyApply: formData.easilyApply,
        tags: formData.tagsText.split(',').map((t) => t.trim()).filter(Boolean),
      };

      const res = await api.post('/jobs', payload);
      if (res.data.success) {
        // 🎉 Congratulation notification for job posting
        toast.success(`🎉 Congratulations! Your job "${formData.title}" is now live!`, {
          duration: 6000,
          style: { background: '#065f46', color: '#fff', fontWeight: '600', maxWidth: '400px' },
          icon: '🚀',
        });
        navigate('/employer/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to post job';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // Pre-fill sample job template helper
  const handleLoadSampleTemplate = () => {
    setFormData({
      ...formData,
      title: 'Senior Frontend Engineer (React / Next.js)',
      companyName: user?.companyName || 'Google India',
      companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80',
      location: 'Bengaluru, Karnataka',
      locationType: 'Hybrid',
      jobType: 'Full-time',
      experienceLevel: 'Senior Level',
      salaryMin: '2000000',
      salaryMax: '3200000',
      currency: '₹',
      salaryPeriod: 'year',
      shiftAndSchedule: 'Monday to Friday, Flexible Hours',
      description: `### About the Opportunity
We are looking for a Senior Frontend Engineer to build world-class user experiences for our next-generation web platforms. You will collaborate with design, product, and platform engineering to craft fast, responsive, and accessible interfaces.

### What you'll do:
* Architect and ship mission-critical user interfaces with React, TypeScript, and modern CSS.
* Optimize web vitals, bundle performance, and user interaction latency.
* Participate in design reviews and mentor junior engineering talent.`,
      qualificationsText: `5+ years of experience with React, TypeScript, and modern JavaScript
Strong understanding of browser performance, CSS architectures, and a11y standards
Experience with automated testing (Jest, Cypress)
Excellent communication and cross-functional team skills`,
      responsibilitiesText: `Deliver scalable, maintainable frontend code for millions of users
Collaborate with product designers to implement pixel-perfect prototypes
Conduct rigorous code reviews and participate in architectural discussions`,
      tagsText: 'React, TypeScript, Frontend, Remote, Next.js',
    });
    toast.success('Sample job details loaded!');
  };

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#2557a7] uppercase tracking-wider">Indeed Employer Hub</span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">Post a Job</h1>
            <p className="text-xs text-gray-500 mt-1">Reach millions of qualified job seekers worldwide.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSampleTemplate}
              className="text-xs font-bold text-[#2557a7] bg-blue-50 hover:bg-blue-100 px-3.5 py-2 rounded-xl border border-blue-200 flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Fill Sample Template
            </button>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8 bg-white rounded-xl p-3 border border-gray-200">
          {[
            { num: 1, label: 'Job Basics' },
            { num: 2, label: 'Pay & Perks' },
            { num: 3, label: 'Description' },
            { num: 4, label: 'Screening' },
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => setStep(s.num)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${
                step === s.num
                  ? 'bg-[#2557a7] text-white shadow-xs'
                  : step > s.num
                  ? 'text-[#2557a7] bg-blue-50'
                  : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === s.num ? 'bg-white text-[#2557a7]' : 'bg-gray-200 text-gray-700'}`}>
                {s.num}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
          {/* STEP 1: Job Basics */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900 border-b pb-3">1. Provide basic job details</h2>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Stripe"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Company Logo URL
                  </label>
                  <input
                    type="url"
                    value={formData.companyLogo}
                    onChange={(e) => setFormData({ ...formData, companyLogo: e.target.value })}
                    placeholder="https://example.com/logo.png"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Location (City, State) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Kolkata, West Bengal or Remote"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Work Location Type
                  </label>
                  <select
                    value={formData.locationType}
                    onChange={(e) => setFormData({ ...formData, locationType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm font-medium"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Employment Type
                  </label>
                  <select
                    value={formData.jobType}
                    onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm font-medium"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Temporary">Temporary</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Experience Level
                  </label>
                  <select
                    value={formData.experienceLevel}
                    onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm font-medium"
                  >
                    <option value="Entry Level">Entry Level</option>
                    <option value="Mid Level">Mid Level</option>
                    <option value="Senior Level">Senior Level</option>
                    <option value="Lead / Principal">Lead / Principal</option>
                    <option value="Executive">Executive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Keywords / Skills Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.tagsText}
                  onChange={(e) => setFormData({ ...formData, tagsText: e.target.value })}
                  placeholder="React, Node.js, TypeScript, AWS"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Pay & Benefits */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900 border-b pb-3">2. Compensation and benefits</h2>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Minimum Pay
                  </label>
                  <input
                    type="number"
                    value={formData.salaryMin}
                    onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                    placeholder="e.g. 1200000"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Maximum Pay
                  </label>
                  <input
                    type="number"
                    value={formData.salaryMax}
                    onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                    placeholder="e.g. 2000000"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Rate Period
                  </label>
                  <select
                    value={formData.salaryPeriod}
                    onChange={(e) => setFormData({ ...formData, salaryPeriod: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm font-medium"
                  >
                    <option value="year">per year</option>
                    <option value="month">per month</option>
                    <option value="hour">per hour</option>
                    <option value="week">per week</option>
                  </select>
                </div>
              </div>

              {/* Currency Selector */}
              <div className="mt-3">
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Currency</label>
                <div className="flex gap-3">
                  {[{ symbol: '₹', label: 'Indian Rupee (₹)' }, { symbol: '$', label: 'US Dollar ($)' }, { symbol: '€', label: 'Euro (€)' }, { symbol: '£', label: 'British Pound (£)' }].map(({ symbol, label }) => (
                    <button
                      key={symbol}
                      type="button"
                      onClick={() => setFormData({ ...formData, currency: symbol })}
                      className={`px-4 py-2 rounded-lg border text-sm font-bold transition-all ${formData.currency === symbol ? 'bg-[#2557a7] text-white border-[#2557a7]' : 'bg-white text-gray-700 border-gray-300 hover:border-[#2557a7]'}`}
                    >
                      {symbol}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Shift & Schedule
                </label>
                <input
                  type="text"
                  value={formData.shiftAndSchedule}
                  onChange={(e) => setFormData({ ...formData, shiftAndSchedule: e.target.value })}
                  placeholder="e.g. Monday to Friday, 8 hour shift"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                />
              </div>

              {/* Benefits Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                  Benefits & Perks
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.benefitsList.map((benefit, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200"
                    >
                      {benefit}
                      <button
                        type="button"
                        onClick={() => removeBenefit(idx)}
                        className="text-emerald-600 hover:text-emerald-900"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customBenefit}
                    onChange={(e) => setCustomBenefit(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
                    placeholder="Add benefit (e.g. Unlimited PTO, Health insurance)..."
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
                  />
                  <button
                    type="button"
                    onClick={addBenefit}
                    className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Job Description & Qualifications */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900 border-b pb-3">3. Job description and requirements</h2>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Full Job Description *
                </label>
                <textarea
                  rows={6}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the role, day-to-day responsibilities, and what makes your company exciting..."
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Qualifications & Requirements (one per line)
                </label>
                <textarea
                  rows={4}
                  value={formData.qualificationsText}
                  onChange={(e) => setFormData({ ...formData, qualificationsText: e.target.value })}
                  placeholder="3+ years of React experience&#10;Strong proficiency with TypeScript&#10;Experience with REST APIs"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm font-mono text-xs"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Key Responsibilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formData.responsibilitiesText}
                  onChange={(e) => setFormData({ ...formData, responsibilitiesText: e.target.value })}
                  placeholder="Design and deliver scalable web features&#10;Collaborate with product and UI designers"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm font-mono text-xs"
                ></textarea>
              </div>
            </div>
          )}

          {/* STEP 4: Screening Questions & Review */}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900 border-b pb-3">4. Candidate screening questions & badges</h2>

              {/* Urgency & Easily Apply Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.urgentlyHiring}
                    onChange={(e) => setFormData({ ...formData, urgentlyHiring: e.target.checked })}
                    className="mt-1 text-[#2557a7] rounded focus:ring-[#2557a7]"
                  />
                  <div>
                    <span className="text-xs font-bold text-rose-700 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-rose-600" />
                      Urgently Hiring Badge
                    </span>
                    <p className="text-[11px] text-gray-500">Highlights your job with a red badge to attract fast applicants.</p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.easilyApply}
                    onChange={(e) => setFormData({ ...formData, easilyApply: e.target.checked })}
                    className="mt-1 text-[#2557a7] rounded focus:ring-[#2557a7]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#2557a7]">
                      Enable "Indeed Easily Apply"
                    </span>
                    <p className="text-[11px] text-gray-500">Let candidates apply directly using their Indeed resume.</p>
                  </div>
                </label>
              </div>

              {/* Screening Questions List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-700 uppercase">
                    Screening Questions for Applicants
                  </label>
                  <button
                    type="button"
                    onClick={addScreeningQuestion}
                    className="text-xs font-bold text-[#2557a7] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Question
                  </button>
                </div>

                {formData.screeningQuestions.map((q, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={q.question}
                        onChange={(e) => updateQuestion(idx, 'question', e.target.value)}
                        placeholder="e.g. Do you have experience with TypeScript?"
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-xs bg-white focus:ring-2 focus:ring-[#2557a7]"
                      />
                    </div>
                    <select
                      value={q.expectedType}
                      onChange={(e) => updateQuestion(idx, 'expectedType', e.target.value)}
                      className="px-2 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                    >
                      <option value="text">Text response</option>
                      <option value="yes_no">Yes / No</option>
                      <option value="number">Number (Years)</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => removeQuestion(idx)}
                      className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 pt-4 border-t border-gray-200 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-5 py-2.5 rounded-xl border border-gray-300 font-bold text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Step
              </button>
            ) : (
              <div></div>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => {
                  if (step === 1 && (!formData.title || !formData.companyName || !formData.location)) {
                    toast.error('Please fill in required fields (Title, Company, Location)');
                    return;
                  }
                  if (step === 3 && !formData.description) {
                    toast.error('Please provide a job description');
                    return;
                  }
                  setStep(step + 1);
                }}
                className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-7 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer shadow-sm"
              >
                Next Step
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitJob}
                disabled={loading}
                className="bg-[#2557a7] hover:bg-[#164081] disabled:opacity-50 text-white font-bold px-8 py-3 rounded-xl text-base flex items-center gap-2 cursor-pointer shadow-md"
              >
                {loading ? 'Publishing...' : 'Publish Job Posting'}
                <CheckCircle2 className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
