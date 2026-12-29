import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  UploadCloud,
  CheckCircle2,
  Building2,
  Briefcase,
  Sparkles,
  Save,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const ProfilePage = () => {
  const { user, updateUserProfile, uploadResume, openAuthModal, quickDemoLogin } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    headline: user?.headline || '',
    bio: user?.bio || '',
    location: user?.location || '',
    phone: user?.phone || '',
    skillsText: (user?.skills || []).join(', '),
    companyName: user?.companyName || '',
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f3f2f1] py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl p-8 border border-gray-200 text-center shadow-sm">
          <User className="w-12 h-12 text-[#2557a7] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900">Your Indeed Profile & Resume</h2>
          <p className="text-sm text-gray-600 mt-2">
            Sign in to manage your profile details, upload your CV for one-click applications, and update your job preferences.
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

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const skillsArray = formData.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    await updateUserProfile({
      name: formData.name,
      headline: formData.headline,
      bio: formData.bio,
      location: formData.location,
      phone: formData.phone,
      skills: skillsArray,
      companyName: formData.companyName,
    });
    setSaving(false);
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
      setUploadingResume(true);
      await uploadResume(file);
      setUploadingResume(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-[#2557a7] text-white font-black flex items-center justify-center text-2xl ring-4 ring-blue-50 shrink-0">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              user.name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black text-gray-900">{user.name}</h1>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider bg-blue-100 text-blue-800">
                {user.role === 'employer' ? 'Employer' : 'Job Seeker'}
              </span>
            </div>
            <p className="text-sm font-semibold text-gray-600 mt-1">{user.headline || 'Indeed Member'}</p>
            <p className="text-xs text-gray-400 mt-0.5">{user.email}</p>
          </div>
        </div>

        {/* Resume Box (for Job Seekers) */}
        {user.role === 'seeker' && (
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Indeed Resume</h2>
            <p className="text-xs text-gray-500 mb-4">
              Your resume is attached automatically when you apply with Indeed Easy Apply.
            </p>

            {user.resumeUrl ? (
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-emerald-600" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">{user.resumeOriginalName || 'Resume.pdf'}</p>
                    <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Active for One-Click Easy Apply
                    </p>
                  </div>
                </div>
                <a
                  href={user.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#2557a7] hover:underline"
                >
                  View Document
                </a>
              </div>
            ) : (
              <div className="p-4 rounded-xl border border-dashed border-gray-300 text-center mb-4 text-xs text-gray-500">
                No resume uploaded yet. Upload your PDF to unlock instant applications.
              </div>
            )}

            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800 cursor-pointer transition-colors">
              <UploadCloud className="w-4 h-4 text-gray-600" />
              <span>{uploadingResume ? 'Uploading...' : user.resumeUrl ? 'Replace Resume (PDF/DOC)' : 'Upload Resume (PDF/DOC)'}</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                disabled={uploadingResume}
                className="hidden"
              />
            </label>
          </div>
        )}

        {/* Profile Edit Form */}
        <form onSubmit={handleProfileSubmit} className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm space-y-5">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">Personal & Professional Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Professional Headline</label>
              <input
                type="text"
                value={formData.headline}
                onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                placeholder="e.g. Senior Full Stack Engineer (React, Node.js)"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Kolkata, West Bengal"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
              />
            </div>
          </div>

          {user.role === 'employer' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Company Name</label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">About / Bio</label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Brief summary of your background, achievements, and career goals..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
            ></textarea>
          </div>

          {user.role === 'seeker' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Skills & Technologies (comma separated)
              </label>
              <input
                type="text"
                value={formData.skillsText}
                onChange={(e) => setFormData({ ...formData, skillsText: e.target.value })}
                placeholder="React, TypeScript, Node.js, Express, MongoDB, Tailwind CSS, AWS"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:ring-2 focus:ring-[#2557a7]"
              />
            </div>
          )}

          <div className="pt-3 border-t flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Profile'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
