import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  X,
  CheckCircle2,
  UploadCloud,
  FileText,
  ArrowRight,
  ArrowLeft,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const ApplyModal = ({ job, isOpen, onClose, onSuccess }) => {
  const { user } = useAuth();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    resumeOption: user?.resumeUrl ? 'existing' : 'upload',
    resumeUrl: user?.resumeUrl || '',
    resumeOriginalName: user?.resumeOriginalName || 'My_Resume.pdf',
    coverLetter: '',
    screeningAnswers: (job?.screeningQuestions || []).map((q) => ({
      question: q.question,
      answer: '',
    })),
  });

  const [uploadedFile, setUploadedFile] = useState(null);

  if (!isOpen || !job) return null;

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      setFormData((prev) => ({ ...prev, resumeOriginalName: file.name, resumeOption: 'upload' }));
    }
  };

  const handleAnswerChange = (index, value) => {
    const updated = [...formData.screeningAnswers];
    updated[index].answer = value;
    setFormData((prev) => ({ ...prev, screeningAnswers: updated }));
  };

  const handleSubmitApplication = async () => {
    setLoading(true);
    try {
      let finalResumeUrl = formData.resumeUrl;
      let finalResumeName = formData.resumeOriginalName;

      if (uploadedFile) {
        const fileForm = new FormData();
        fileForm.append('resume', uploadedFile);
        const uploadRes = await api.post('/auth/upload-resume', fileForm, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (uploadRes.data.success) {
          finalResumeUrl = uploadRes.data.resumeUrl;
          finalResumeName = uploadRes.data.resumeOriginalName;
        }
      }

      const payload = {
        jobId: job._id,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        resumeUrl: finalResumeUrl,
        resumeOriginalName: finalResumeName,
        coverLetter: formData.coverLetter,
        screeningAnswers: formData.screeningAnswers,
      };

      const res = await api.post('/applications', payload);
      if (res.data.success) {
        setSubmitted(true);
        // 🎉 Congratulation toast notification
        toast.success(`🎉 Congratulations! Application submitted for ${job.title}!`, {
          duration: 5000,
          style: { background: '#065f46', color: '#fff', fontWeight: '600' },
          icon: '🎊',
        });
        if (onSuccess) onSuccess(job._id);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit application';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const canProceedStep1 = formData.fullName.trim() !== '' && formData.email.trim() !== '';
  const canProceedStep2 =
    formData.resumeOption === 'existing' ||
    (formData.resumeOption === 'upload' && (uploadedFile || formData.resumeUrl));

  const stepLabels = ['Contact', 'Resume', 'Questions', 'Review'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden border border-gray-200 animate-in fade-in zoom-in-95 duration-150">

        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-[#2557a7] to-[#1a3f7a]">
          <div>
            <span className="text-xs font-bold text-blue-200 uppercase tracking-wider">Indeed Apply</span>
            <h3 className="text-base font-bold text-white truncate max-w-sm">{job.title}</h3>
            <p className="text-xs text-blue-200">{job.companyName} · {job.location}</p>
          </div>
          <button
            onClick={onClose}
            title="Close application"
            className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {!submitted && (
          <div className="px-6 pt-4 pb-2 bg-gray-50 border-b border-gray-100">
            <div className="flex items-center gap-1">
              {stepLabels.map((label, i) => {
                const stepNum = i + 1;
                const isDone = step > stepNum;
                const isActive = step === stepNum;
                return (
                  <React.Fragment key={i}>
                    <div className="flex flex-col items-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isDone ? 'bg-emerald-500 text-white' : isActive ? 'bg-[#2557a7] text-white' : 'bg-gray-200 text-gray-500'
                      }`}>
                        {isDone ? '✓' : stepNum}
                      </div>
                      <span className={`text-[10px] mt-0.5 font-semibold ${isActive ? 'text-[#2557a7]' : 'text-gray-400'}`}>{label}</span>
                    </div>
                    {i < stepLabels.length - 1 && (
                      <div className={`flex-1 h-0.5 mb-4 transition-all ${step > stepNum ? 'bg-emerald-400' : 'bg-gray-200'}`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-6 md:p-8">
          {submitted ? (
            // 🎉 Success Screen
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="text-3xl mb-2">🎉</div>
              <h2 className="text-2xl font-extrabold text-gray-900">Congratulations!</h2>
              <p className="text-base font-semibold text-emerald-600 mt-1">Application Submitted Successfully!</p>
              <p className="text-sm text-gray-600 mt-3 max-w-md mx-auto">
                Your application for <span className="font-bold text-gray-900">{job.title}</span> at{' '}
                <span className="font-bold text-gray-900">{job.companyName}</span> has been sent to the employer. Good luck! 🍀
              </p>
              <div className="mt-4 text-xs text-gray-500 bg-blue-50 border border-blue-100 rounded-lg p-3">
                💡 Tip: Check <strong>My Applications</strong> to track your application status.
              </div>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={onClose}
                  className="bg-[#2557a7] hover:bg-[#164081] text-white px-8 py-2.5 rounded-xl font-bold text-sm transition-colors shadow-md"
                >
                  Done ✓
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* STEP 1: Contact */}
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Contact Information</h4>
                    <p className="text-xs text-gray-500">The employer will use this to contact you.</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Aditi Ghosh"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="aditi@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number (India)</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] focus:border-transparent text-sm"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Resume */}
              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Add a Resume for the Employer</h4>
                    <p className="text-xs text-gray-500">Choose an existing resume or upload a new file.</p>
                  </div>
                  {user?.resumeUrl && (
                    <div
                      onClick={() => setFormData({ ...formData, resumeOption: 'existing' })}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                        formData.resumeOption === 'existing' ? 'border-[#2557a7] bg-blue-50/50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-6 h-6 text-[#2557a7]" />
                        <div>
                          <p className="text-sm font-bold text-gray-900">Use Profile Resume</p>
                          <p className="text-xs text-gray-500">{formData.resumeOriginalName || 'Resume.pdf'}</p>
                        </div>
                      </div>
                      <input type="radio" name="resumeChoice" checked={formData.resumeOption === 'existing'} onChange={() => setFormData({ ...formData, resumeOption: 'existing' })} className="text-[#2557a7]" />
                    </div>
                  )}
                  <div
                    onClick={() => setFormData({ ...formData, resumeOption: 'upload' })}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.resumeOption === 'upload' ? 'border-[#2557a7] bg-blue-50/50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <UploadCloud className="w-6 h-6 text-gray-600" />
                        <div>
                          <p className="text-sm font-bold text-gray-900">Upload New Resume</p>
                          <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 10MB</p>
                        </div>
                      </div>
                      <input type="radio" name="resumeChoice" checked={formData.resumeOption === 'upload'} onChange={() => setFormData({ ...formData, resumeOption: 'upload' })} className="text-[#2557a7]" />
                    </div>
                    <label className="block w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-[#2557a7] bg-white transition-colors">
                      <span className="text-xs font-semibold text-[#2557a7]">
                        {uploadedFile ? uploadedFile.name : 'Click to select file from computer'}
                      </span>
                      <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileUpload} className="hidden" />
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 3: Screening Questions */}
              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Questions from the Employer</h4>
                    <p className="text-xs text-gray-500">Please answer the questions below.</p>
                  </div>
                  {job.screeningQuestions && job.screeningQuestions.length > 0 ? (
                    job.screeningQuestions.map((q, idx) => (
                      <div key={idx} className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700">
                          {q.question} {q.required && <span className="text-red-500">*</span>}
                        </label>
                        {q.expectedType === 'yes_no' ? (
                          <div className="flex gap-4 pt-1">
                            {['Yes', 'No'].map((opt) => (
                              <label key={opt} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                                <input type="radio" name={`question-${idx}`} value={opt} checked={formData.screeningAnswers[idx]?.answer === opt} onChange={(e) => handleAnswerChange(idx, e.target.value)} className="text-[#2557a7]" />
                                {opt}
                              </label>
                            ))}
                          </div>
                        ) : (
                          <input
                            type={q.expectedType === 'number' ? 'number' : 'text'}
                            value={formData.screeningAnswers[idx]?.answer || ''}
                            onChange={(e) => handleAnswerChange(idx, e.target.value)}
                            placeholder="Your answer"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                          />
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-4 bg-gray-50 rounded-xl text-center text-sm text-gray-600">
                      No additional screening questions required! Click Continue.
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: Review */}
              {step === 4 && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Review Your Application</h4>
                    <p className="text-xs text-gray-500">Add an optional message to stand out.</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl space-y-2 text-xs text-gray-700 border border-blue-100">
                    <p><span className="font-bold">Applicant:</span> {formData.fullName} ({formData.email})</p>
                    <p><span className="font-bold">Phone:</span> {formData.phone || 'Not specified'}</p>
                    <p><span className="font-bold">Resume:</span> {formData.resumeOriginalName || 'Resume attached'}</p>
                    <p><span className="font-bold">Applying for:</span> {job.title} at {job.companyName}</p>
                    <p><span className="font-bold">Location:</span> {job.location}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Cover Letter / Message to Recruiter (Optional)
                    </label>
                    <textarea
                      rows={4}
                      value={formData.coverLetter}
                      onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                      placeholder="Dear Hiring Manager, I am excited to apply for this role. My experience in..."
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="mt-8 pt-4 border-t border-gray-200 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-4 py-2 rounded-lg border border-gray-300 font-semibold text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg border border-gray-300 font-semibold text-sm text-gray-500 hover:bg-gray-50 flex items-center gap-1.5 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    disabled={step === 1 ? !canProceedStep1 : step === 2 ? !canProceedStep2 : false}
                    className="bg-[#2557a7] hover:bg-[#164081] disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl text-sm flex items-center gap-1.5 transition-colors"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitApplication}
                    disabled={loading}
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold px-8 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-colors shadow-lg"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>Submitting...</span>
                    ) : (
                      <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Submit Application</span>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
