import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  Printer,
  Sparkles,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  ArrowRight,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Download,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const ResumeBuilderPage = () => {
  const { user, updateUserProfile } = useAuth();

  const [resumeData, setResumeData] = useState({
    fullName: user?.name || 'Aditi Ghosh',
    email: user?.email || 'aditi.ghosh@example.com',
    phone: user?.phone || '+91 98300 12345',
    location: user?.location || 'Kolkata, West Bengal',
    website: 'https://linkedin.com/in/aditighosh',
    summary:
      user?.bio ||
      'Senior Full Stack Engineer with 5+ years of experience designing, architecting, and deploying high-performance React and Node.js web applications. Passionate about scalable distributed systems, clean architecture, and UI/UX precision.',
    skills: user?.skills?.length
      ? user.skills
      : ['React', 'JavaScript (ES6+)', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'AWS', 'RESTful APIs', 'Git'],
    experience: user?.experience?.length
      ? user.experience
      : [
          {
            title: 'Senior Frontend Engineer',
            company: 'TechCorp Labs',
            location: 'Kolkata, West Bengal',
            startDate: 'Jan 2022',
            endDate: 'Present',
            current: true,
            bullets: [
              'Architected design system in React & TypeScript, boosting team delivery velocity by 35%.',
              'Engineered high-throughput client dashboard handling 500k daily active users with sub-100ms response time.',
              'Mentored 6 junior/mid-level engineers and established strict code review standards.',
            ],
          },
          {
            title: 'Full Stack Developer',
            company: 'Innovate Digital',
            location: 'Bengaluru, Karnataka',
            startDate: 'Jun 2019',
            endDate: 'Dec 2021',
            current: false,
            bullets: [
              'Built scalable RESTful microservices with Node.js, Express, and MongoDB.',
              'Migrated legacy monolithic UI to modern React and Tailwind CSS.',
              'Integrated automated CI/CD deployment pipelines on AWS using Docker.',
            ],
          },
        ],
    education: user?.education?.length
      ? user.education.map((e) => ({
          school: e.school || 'University of California, Berkeley',
          degree: e.degree || 'B.S. in Computer Science',
          field: e.field || 'Software Engineering',
          year: e.year || '2019',
        }))
      : [
          {
            school: 'MAKAUT, West Bengal',
            degree: 'B.S. in Computer Science',
            field: 'Software Engineering',
            year: '2019',
          },
        ],
  });

  const [newSkill, setNewSkill] = useState('');

  const handlePrint = () => {
    window.print();
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, newSkill.trim()],
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (index) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter((_, i) => i !== index),
    });
  };

  const handleAddExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [
        ...resumeData.experience,
        {
          title: 'Software Engineer',
          company: 'Company Name',
          location: 'Remote',
          startDate: '2023',
          endDate: 'Present',
          current: true,
          bullets: ['Key achievement and responsibility description.'],
        },
      ],
    });
  };

  const handleRemoveExperience = (index) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((_, i) => i !== index),
    });
  };

  const handleSaveToProfile = async () => {
    if (!user) {
      toast.error('Please sign in to sync with your profile.');
      return;
    }
    await updateUserProfile({
      name: resumeData.fullName,
      headline: `${resumeData.experience[0]?.title || 'Professional'} | Indeed Candidate`,
      bio: resumeData.summary,
      location: resumeData.location,
      phone: resumeData.phone,
      skills: resumeData.skills,
    });
    toast.success('Resume synced to your Indeed profile for 1-Click Easy Apply!');
  };

  return (
    <div className="min-h-screen bg-[#f3f2f1] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 print:hidden">
          <div>
            <span className="text-xs font-bold text-[#2557a7] uppercase tracking-wider">
              Free Career Tools
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mt-1">
              ATS-Friendly Resume Builder
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Create a recruiter-ready, ATS-compliant resume in minutes. Print, download, or sync directly to your profile.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveToProfile}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Save className="w-4 h-4" />
              Sync to Indeed Profile
            </button>
            <button
              onClick={handlePrint}
              className="bg-[#2557a7] hover:bg-[#164081] text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print / Save as PDF
            </button>
          </div>
        </div>

        {/* 2-Column Layout: Form on Left, Live ATS Resume on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-5 space-y-6 print:hidden">
            {/* Contact Details Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-[#2557a7]" />
                1. Contact & Header
              </h2>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={resumeData.fullName}
                  onChange={(e) => setResumeData({ ...resumeData, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#2557a7]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={resumeData.email}
                    onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#2557a7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone</label>
                  <input
                    type="text"
                    value={resumeData.phone}
                    onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#2557a7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Location</label>
                  <input
                    type="text"
                    value={resumeData.location}
                    onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#2557a7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Website / Portfolio</label>
                  <input
                    type="text"
                    value={resumeData.website}
                    onChange={(e) => setResumeData({ ...resumeData, website: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#2557a7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Professional Summary</label>
                <textarea
                  rows={3}
                  value={resumeData.summary}
                  onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#2557a7]"
                ></textarea>
              </div>
            </div>

            {/* Work Experience */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#2557a7]" />
                  2. Work Experience
                </h2>
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="text-xs font-bold text-[#2557a7] hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Position
                </button>
              </div>

              {resumeData.experience.map((exp, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-700">Role #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(idx)}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) => {
                      const updated = [...resumeData.experience];
                      updated[idx].title = e.target.value;
                      setResumeData({ ...resumeData, experience: updated });
                    }}
                    placeholder="Job Title"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white font-bold"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => {
                        const updated = [...resumeData.experience];
                        updated[idx].company = e.target.value;
                        setResumeData({ ...resumeData, experience: updated });
                      }}
                      placeholder="Company Name"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={exp.startDate + ' - ' + exp.endDate}
                      onChange={(e) => {
                        const updated = [...resumeData.experience];
                        updated[idx].startDate = e.target.value.split('-')[0] || '';
                        updated[idx].endDate = e.target.value.split('-')[1] || '';
                        setResumeData({ ...resumeData, experience: updated });
                      }}
                      placeholder="e.g. 2021 - Present"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Skills Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
              <h2 className="text-base font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#2557a7]" />
                3. Skills
              </h2>

              <div className="flex flex-wrap gap-1.5">
                {resumeData.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-[#2557a7] border border-blue-200"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(idx)}
                      className="hover:text-red-600 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  placeholder="Add skill (e.g. Next.js, Redux)..."
                  className="flex-1 px-3 py-1.5 rounded-lg border border-gray-300 text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-3 py-1.5 rounded-lg bg-[#2557a7] text-white font-bold text-xs"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live ATS Resume Preview */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 md:p-12 border border-gray-300 shadow-lg sticky top-20 text-gray-900 font-sans print:shadow-none print:border-none print:p-0">
              {/* Header */}
              <div className="border-b-2 border-gray-800 pb-4 mb-5 text-center">
                <h1 className="text-2xl font-black tracking-tight text-gray-900 uppercase">
                  {resumeData.fullName}
                </h1>
                <div className="flex items-center justify-center flex-wrap gap-3 text-xs text-gray-600 mt-2 font-medium">
                  {resumeData.location && <span>{resumeData.location}</span>}
                  {resumeData.phone && <span>• {resumeData.phone}</span>}
                  {resumeData.email && <span>• {resumeData.email}</span>}
                  {resumeData.website && <span>• {resumeData.website}</span>}
                </div>
              </div>

              {/* Summary */}
              {resumeData.summary && (
                <div className="mb-5">
                  <h2 className="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
                    Professional Summary
                  </h2>
                  <p className="text-xs text-gray-700 leading-relaxed text-justify font-normal">
                    {resumeData.summary}
                  </p>
                </div>
              )}

              {/* Experience */}
              {resumeData.experience && resumeData.experience.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-3">
                    Work Experience
                  </h2>
                  <div className="space-y-4">
                    {resumeData.experience.map((exp, idx) => (
                      <div key={idx} className="text-xs">
                        <div className="flex justify-between items-baseline font-bold text-gray-900">
                          <span className="text-sm font-bold text-[#2557a7]">{exp.title}</span>
                          <span className="text-xs text-gray-500 font-normal">{exp.startDate} – {exp.endDate}</span>
                        </div>
                        <div className="text-gray-700 font-semibold mb-1">{exp.company} {exp.location && `• ${exp.location}`}</div>
                        {exp.bullets && (
                          <ul className="list-disc list-inside space-y-1 text-gray-700 text-xs">
                            {exp.bullets.map((b, bIdx) => (
                              <li key={bIdx} className="leading-relaxed">{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {resumeData.education && resumeData.education.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
                    Education
                  </h2>
                  <div className="space-y-2">
                    {resumeData.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-baseline text-xs">
                        <div>
                          <span className="font-bold text-gray-900">{edu.degree}</span>
                          <span className="text-gray-600"> – {edu.school}</span>
                        </div>
                        <span className="text-gray-500">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {resumeData.skills && resumeData.skills.length > 0 && (
                <div>
                  <h2 className="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
                    Technical Skills & Competencies
                  </h2>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    <span className="font-bold text-gray-900">Core Technologies: </span>
                    {resumeData.skills.join(' • ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
