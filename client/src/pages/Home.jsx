import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get('/jobs');
        setJobs(res.data.slice(0, 6)); // Get latest 6 jobs
      } catch (error) {
        console.error('Error fetching jobs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleSearch = () => {
    navigate(`/jobs?search=${search}&location=${location}`);
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.abs(now - date) / 36e5;
    
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const getInitials = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'C';
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary-container rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -right-24 w-64 h-64 bg-tertiary-fixed rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-lg text-center">
          <h1 className="font-display-lg text-display-lg mb-md max-w-3xl mx-auto">Find your next career move</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl max-w-2xl mx-auto">
            Discover thousands of job opportunities from leading companies and take the next step in your professional journey.
          </p>
          
          {/* Search Component */}
          <div className="max-w-4xl mx-auto bg-surface-container-lowest p-sm rounded-full shadow-lg border border-outline-variant flex flex-col md:flex-row items-center gap-base mb-xl">
            <div className="flex-1 flex items-center px-md w-full border-b md:border-b-0 md:border-r border-outline-variant py-sm md:py-0">
              <span className="material-symbols-outlined text-outline mr-sm">search</span>
              <input
                className="w-full bg-transparent border-none focus:ring-0 focus:outline-none font-body-md placeholder:text-outline"
                placeholder="Job title, keywords, or company"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex-1 flex items-center px-md w-full py-sm md:py-0">
              <span className="material-symbols-outlined text-outline mr-sm">location_on</span>
              <input
                className="w-full bg-transparent border-none focus:ring-0 focus:outline-none font-body-md placeholder:text-outline"
                placeholder="City or remote"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <button 
              onClick={handleSearch}
              className="w-full md:w-auto bg-secondary text-white px-xl py-md rounded-full font-bold hover:shadow-md transition-all"
            >
              Search Jobs
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-md">
            <Link to="/jobs" className="px-xl py-md bg-secondary text-white rounded-xl font-bold flex items-center justify-center gap-sm hover:opacity-90 transition-all">
              <span className="material-symbols-outlined">work</span> Find a Job
            </Link>
            <Link to="/employer/post-job" className="px-xl py-md bg-surface-container-lowest border border-secondary text-secondary rounded-xl font-bold flex items-center justify-center gap-sm hover:bg-surface-container-low transition-all">
              <span className="material-symbols-outlined">post_add</span> Post a Job
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Signals / Logo Cloud */}
      <section className="py-xl bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-lg">
          <p className="text-center font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-lg">Trusted by high-growth companies</p>
          <div className="logo-cloud flex flex-wrap justify-center items-center gap-xl md:gap-32">
            <img className="h-8 w-auto" alt="Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNH7XftnWrSTPQwnYjQ_rYotTkSmg2TS4V-chsCHMzpeUCv-Hp5aWU6xx4HWw-CPRftVviAytsHfs_OYXY47ntfwg2sVG4Fh_1F8H7q03PyJliLuPruN3FSdj72q6N_3wWU3q6LrQZz570Y0Mj0mVTdyTAG5j09pZNX6Sw29XtCydZngB73C6Erf1_gl6jZadaxLZYYC-VSnLL4kXnIDqD4gwQbZNcFPgVh8yA08H-hRw9fOSE_YVOPUSGerr0g9lGYoS366LSK4w"/>
            <img className="h-8 w-auto" alt="Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoYaHCHYrwYMF5ozNZlm1WC3_lN0Lissi8xrRCCaWNRIMoi3Rgx2pXK-PupWNs3zsjz6SykkSSMKBPRadpMZTRwEPuOH7Nt9zws2_RGyeQj5t7vbLOra7tWeYro1Xv34diciZycE_qKXVPiBKdeg41zO3psC7m0_FM_3-jomw5u0NUw5Pvcq37mTTvpEDoCBh0qDAwbdlxskqHo76n7EU4mAOcj5UbW0jH-5YbINhwiaoJSbOXRJrcmWmNGBzFVDmjws-Ifuf1hMs"/>
            <img className="h-8 w-auto" alt="Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7l1ywYgKKXTspISIg5f2wlCaFqNhKtcb0timqy9VCLH0ZzZC3V-mkc5Tk6HXbovICVdCpiaHvimrh8ZH611Jdr7JOjiLE-B-pAozeVvNEKP5-SPZO4W4-Ra_w-jvg3NjcGSTNXQK1svPHVG4jpgnW2UXUUlOihqKkFUbLtfw6YF5woAkVJ4-qvEy9FpEXqo0pSwqnzSTdUr01gEuDgBV_r2_-wnlwdemzfcgexsUk5HH5w1SxSWy0MwgXogM-MovEfZNwRVAMMys"/>
            <img className="h-8 w-auto" alt="Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV7O3aipYnZAznk-XX3WbT-upFvKdF0CvjAMJpajXifPZkaDTtU5tI14lVaCcT7KsSstwRxtzKn2E4Q3kiY3u_i8uA1yEQXgbXolF6FobtP39yF6WYZayLtI3z3Mlxm4Ii7S2deeVsOkSZUgJ4X-S6lEd44MgKvm972VoOqy6SJpYpQnfVUMoSpyj6nPSf0IxxLsY52eKxx6pCJWf9Bw8cdjOKvfOYvtiXbg_0nC9XnOvksurlAFmfF9ysYOW-ddu4bb-cgN0QA8U"/>
          </div>
        </div>
      </section>

      {/* Platform Stats */}
      <section className="py-xl border-y border-outline-variant bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-lg grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
          <div>
            <p className="font-headline-lg text-headline-lg text-secondary">450k+</p>
            <p className="font-body-md text-body-md text-on-surface-variant">Active Jobs</p>
          </div>
          <div>
            <p className="font-headline-lg text-headline-lg text-secondary">12k+</p>
            <p className="font-body-md text-body-md text-on-surface-variant">Companies</p>
          </div>
          <div>
            <p className="font-headline-lg text-headline-lg text-secondary">2.5M</p>
            <p className="font-body-md text-body-md text-on-surface-variant">Success Stories</p>
          </div>
          <div>
            <p className="font-headline-lg text-headline-lg text-secondary">100%</p>
            <p className="font-body-md text-body-md text-on-surface-variant">Verified Listings</p>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-xl max-w-container-max mx-auto px-lg">
        <div className="flex justify-between items-end mb-xl">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary">Featured Opportunities</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Hand-picked roles from top-tier employers</p>
          </div>
          <Link to="/jobs" className="hidden md:flex items-center gap-xs text-secondary font-bold hover:underline">
            View all jobs <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 font-body-md">Loading jobs...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {jobs.map((job, index) => (
              <div key={job._id} className="bg-surface-container-lowest p-lg rounded-xl border border-outline-variant job-card-hover transition-all duration-300 flex flex-col h-full">
                <div className="flex justify-between items-start mb-md">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center overflow-hidden text-secondary font-headline-md">
                    {getInitials(job.employer?.companyName)}
                  </div>
                  {index < 2 && (
                    <span className="px-sm py-xs bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full font-label-md text-label-md uppercase">New</span>
                  )}
                </div>
                <h3 className="font-title-lg text-title-lg mb-xs">{job.title}</h3>
                <p className="text-on-surface-variant font-body-md mb-md">
                  {job.employer?.companyName || 'Confidential'} • {job.location}
                </p>
                <div className="flex flex-wrap gap-xs mb-lg">
                  <span className="px-sm py-xs bg-surface-container rounded-lg font-label-md text-label-md text-secondary">{job.jobType || 'Full-time'}</span>
                  {job.salaryMin && job.salaryMax && (
                    <span className="px-sm py-xs bg-surface-container rounded-lg font-label-md text-label-md text-secondary">
                      ${(job.salaryMin / 1000).toFixed(0)}k - ${(job.salaryMax / 1000).toFixed(0)}k
                    </span>
                  )}
                </div>
                <div className="mt-auto pt-md border-t border-outline-variant flex justify-between items-center">
                  <span className="font-label-md text-label-md text-outline">
                    Posted {getTimeAgo(job.createdAt)}
                  </span>
                  <Link to={`/jobs/${job._id}`} className="text-secondary font-bold hover:text-primary transition-colors">
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-xl text-center md:hidden">
          <Link to="/jobs" className="block w-full py-md border border-secondary text-secondary font-bold rounded-xl hover:bg-surface-container-low transition-all">
            View All Jobs
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-xl max-w-container-max mx-auto px-lg">
        <div className="bg-primary-container text-white rounded-3xl p-xl flex flex-col md:flex-row items-center justify-between gap-xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -right-24 -bottom-24 w-80 h-80 bg-secondary rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 text-center md:text-left">
            <h2 className="font-headline-lg text-headline-lg mb-sm">Hiring for your team?</h2>
            <p className="font-body-lg text-body-lg text-on-primary-container max-w-lg">
              Access our network of over 2.5 million qualified professionals and find your next star hire today.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-md">
            <Link to="/employer/post-job" className="px-xl py-md bg-secondary-container text-white rounded-xl font-bold hover:opacity-90 transition-all text-center">
              Post a Job Now
            </Link>
            <Link to="/contact" className="px-xl py-md bg-white/10 border border-white/20 text-white rounded-xl font-bold hover:bg-white/20 transition-all text-center">
              Schedule a Demo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
