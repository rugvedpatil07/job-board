import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full py-16 bg-gray-900 border-t border-gray-800 mt-auto text-white">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-6 inline-block">CareerStream</Link>
          <p className="text-gray-400 text-sm leading-relaxed mb-6 w-full md:pr-4">
            Connecting ambition with opportunity since 2024. Your trusted partner in professional growth and security.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6 text-gray-100">For Seekers</h4>
          <ul className="space-y-3">
            <li><Link className="text-gray-400 hover:text-blue-400 transition-colors text-sm" to="/jobs">Find Jobs</Link></li>
            <li><Link className="text-gray-400 hover:text-blue-400 transition-colors text-sm" to="/privacy">Privacy Policy</Link></li>
            <li><Link className="text-gray-400 hover:text-blue-400 transition-colors text-sm" to="/security">Security & Trust</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6 text-gray-100">For Employers</h4>
          <ul className="space-y-3">
            <li><Link className="text-gray-400 hover:text-blue-400 transition-colors text-sm" to="/employer/post-job">Post a Job</Link></li>
            <li><Link className="text-gray-400 hover:text-blue-400 transition-colors text-sm" to="/employer/dashboard">Employer Dashboard</Link></li>
            <li><Link className="text-gray-400 hover:text-blue-400 transition-colors text-sm" to="/">Contact Support</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6 text-gray-100">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Get the latest jobs sent to your inbox.</p>
          <div className="flex gap-2">
            <input className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-full text-sm text-white placeholder-gray-500" placeholder="Email address" type="email" />
            <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 px-4 rounded-lg flex items-center justify-center transition-colors font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} CareerStream Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a className="text-gray-500 hover:text-blue-400 transition-colors text-sm" href="#">Twitter</a>
          <a className="text-gray-500 hover:text-blue-400 transition-colors text-sm" href="#">LinkedIn</a>
          <a className="text-gray-500 hover:text-blue-400 transition-colors text-sm" href="#">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
