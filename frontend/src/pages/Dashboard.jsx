import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { jobsApi, resumeApi } from '../services/api';
import Navbar from '../components/Navbar';
import ResumeUpload from '../components/ResumeUpload';
import JobCard from '../components/JobCard';
import CaptchaModal from '../components/CaptchaModal';
import { RefreshCw, Zap, Bell, CheckCircle2, AlertCircle, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [resumeData, setResumeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingJobs, setIsFetchingJobs] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [jobsRes, resumeRes] = await Promise.all([
        jobsApi.getList(),
        resumeApi.getData()
      ]);
      setJobs(jobsRes.data);
      setResumeData(resumeRes.data);
    } catch (err) {
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFetchJobs = async () => {
    if (!resumeData?.resume_path) {
      toast.error('Please upload your resume first');
      return;
    }
    setIsFetchingJobs(true);
    try {
      const res = await jobsApi.fetchNew();
      setJobs(res.data);
      toast.success('Found 15 top jobs for you!');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to fetch jobs');
    } finally {
      setIsFetchingJobs(false);
    }
  };

  const handleApplyAll = async (captcha, expected) => {
    setIsApplying(true);
    try {
      const res = await jobsApi.applyAll(captcha, expected);
      toast.success(`Applied to ${res.data.applied} jobs! Check your email.`);
      setShowCaptcha(false);
      fetchData(); // Refresh job statuses
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Application process failed');
    } finally {
      setIsApplying(false);
    }
  };

  const pendingJobs = jobs.filter(j => j.status === 'pending');
  const appliedJobs = jobs.filter(j => j.status === 'applied');

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
              Hello, {user?.full_name?.split(' ')[0]}
            </h1>
            <p className="text-slate-400 mt-2 text-lg">Manage your automated job applications</p>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={handleFetchJobs}
              disabled={isFetchingJobs || !resumeData?.resume_path}
              className="px-6 py-3 bg-slate-900 border border-slate-800 rounded-xl hover:border-blue-500/50 hover:bg-slate-800 transition-all flex items-center gap-2 font-medium disabled:opacity-50"
            >
              <RefreshCw className={isFetchingJobs ? 'animate-spin' : ''} size={20} />
              Fetch Daily Jobs
            </button>
            <button 
              onClick={() => setShowCaptcha(true)}
              disabled={pendingJobs.length === 0}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2 font-bold disabled:opacity-50"
            >
              <Zap size={20} />
              Apply All ({pendingJobs.length})
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Stats & Resume */}
          <div className="lg:col-span-4 space-y-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Bell className="text-blue-400" size={20} /> Career Insights
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <p className="text-slate-500 text-sm">Applied</p>
                  <p className="text-2xl font-bold text-white">{appliedJobs.length}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <p className="text-slate-500 text-sm">Pending</p>
                  <p className="text-2xl font-bold text-white">{pendingJobs.length}</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Briefcase className="text-blue-400" size={20} /> Your Resume
              </h3>
              <ResumeUpload onUploadSuccess={(data) => setResumeData(data)} currentData={resumeData} />
            </div>
          </div>

          {/* Right Column: Job List */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Recommended Jobs
                <span className="bg-blue-500/10 text-blue-400 text-xs px-2 py-1 rounded-md border border-blue-500/20">TOP 15</span>
              </h2>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Loader2 className="animate-spin text-blue-500" size={48} />
                <p className="text-slate-400">Loading your jobs...</p>
              </div>
            ) : jobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-900/30 rounded-3xl border-2 border-dashed border-slate-800">
                <AlertCircle className="mx-auto text-slate-700 mb-4" size={64} />
                <h3 className="text-xl font-medium text-slate-400">No jobs fetched yet</h3>
                <p className="text-slate-600 mt-2 max-w-sm mx-auto">Upload your resume and click "Fetch Daily Jobs" to see the best opportunities for your role.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <CaptchaModal 
        isOpen={showCaptcha} 
        onClose={() => setShowCaptcha(false)} 
        onConfirm={handleApplyAll}
        isSubmitting={isApplying}
      />
    </div>
  );
};

const Loader2 = ({ className, size }) => (
  <svg
    className={`animate-spin ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    width={size}
    height={size}
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

export default Dashboard;
