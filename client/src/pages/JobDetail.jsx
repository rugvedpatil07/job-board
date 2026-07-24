import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { MapPin, Briefcase, DollarSign, Calendar, Clock, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

const JobDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Application modal state
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (error) {
        console.error('Error fetching job details', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    
    // Check if candidate has uploaded resume previously or is uploading now
    if (!user.resumeUrl && !resumeFile) {
      toast.error('Please upload a resume to apply.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('jobId', job._id);
      formData.append('coverLetter', coverLetter);
      if (resumeFile) {
        formData.append('resume', resumeFile);
      }

      await api.post('/applications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      toast.success('Application submitted successfully!');
      setShowApplyModal(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading job details...</div>;
  }

  if (!job) {
    return <div className="text-center py-20 text-red-600">Job not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <Link to="/jobs" className="text-blue-600 hover:underline mb-6 inline-block">
        &larr; Back to all jobs
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="border-b border-gray-200 p-8 sm:p-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{job.title}</h1>
              <div className="text-xl text-blue-600 font-medium mb-4">
                {job.employer?.companyName}
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-1.5 text-gray-400" />
                  {job.location}
                </div>
                <div className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-1.5 text-gray-400" />
                  {job.jobType}
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-1.5 text-gray-400" />
                  {job.salaryMin && job.salaryMax 
                    ? `$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}`
                    : 'Salary not disclosed'}
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-3 min-w-[200px]">
              {(!user || user.role === 'candidate') && (
                <button
                  onClick={() => {
                    if (!user) {
                      toast('Please login as a candidate to apply', { icon: 'ℹ️' });
                    } else {
                      setShowApplyModal(true);
                    }
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-center shadow-md"
                >
                  Apply Now
                </button>
              )}
              <div className="text-xs text-center text-gray-500 flex items-center justify-center">
                <Clock className="h-4 w-4 mr-1" />
                Posted {new Date(job.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row">
          <div className="p-8 sm:p-10 lg:w-2/3 lg:border-r border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Job Description</h2>
            <div className="prose max-w-none text-gray-700 whitespace-pre-wrap mb-8">
              {job.description}
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-4">Requirements</h2>
            <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
              {job.requirements}
            </div>
          </div>

          {/* Sidebar / Company Info */}
          <div className="p-8 sm:p-10 lg:w-1/3 bg-gray-50">
            <h3 className="text-lg font-bold text-gray-900 mb-4">About the Company</h3>
            <div className="text-gray-700 mb-6">
              {job.employer?.companyDescription || 'No description provided.'}
            </div>
            
            {job.employer?.companyWebsite && (
              <a 
                href={job.employer.companyWebsite.startsWith('http') ? job.employer.companyWebsite : `https://${job.employer.companyWebsite}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-blue-600 hover:underline"
              >
                <Globe className="h-4 w-4 mr-2" />
                Visit Website
              </a>
            )}

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Job Details</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-500">Category:</span>
                  <span className="font-medium text-gray-900">{job.category}</span>
                </li>
                {job.deadline && (
                  <li className="flex justify-between text-red-600">
                    <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> Deadline:</span>
                    <span className="font-medium">{new Date(job.deadline).toLocaleDateString()}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setShowApplyModal(false)}></div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <form onSubmit={handleApply}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    Apply for {job.title}
                  </h3>
                  <div className="mt-4">
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Cover Letter / Note</label>
                      <textarea
                        rows={4}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        placeholder="Introduce yourself and explain why you're a good fit..."
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Resume</label>
                      {user.resumeUrl && (
                        <p className="text-sm text-green-600 mb-2">
                          ✓ You have a resume on file. You can upload a new one to replace it for this application.
                        </p>
                      )}
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setResumeFile(e.target.files[0])}
                        className="mt-1 block w-full text-sm text-gray-500
                          file:mr-4 file:py-2 file:px-4
                          file:rounded-md file:border-0
                          file:text-sm file:font-semibold
                          file:bg-blue-50 file:text-blue-700
                          hover:file:bg-blue-100"
                      />
                      <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX up to 5MB</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
