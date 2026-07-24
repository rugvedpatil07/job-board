import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full py-xl bg-surface-container-highest border-t border-outline-variant mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-lg max-w-container-max mx-auto">
        <div className="col-span-1 md:col-span-1">
          <span className="font-headline-md text-headline-md font-bold text-primary mb-md block">CareerStream</span>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md max-w-xs">
            Connecting ambition with opportunity since 2024. Your trusted partner in professional growth.
          </p>
        </div>
        <div>
          <h4 className="font-title-lg text-title-lg mb-md">For Seekers</h4>
          <ul className="space-y-sm">
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" to="/">About Us</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" to="/">Terms of Service</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" to="/">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-title-lg text-title-lg mb-md">For Employers</h4>
          <ul className="space-y-sm">
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" to="/employer/post-job">For Employers</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" to="/">Career Advice</Link></li>
            <li><Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" to="/">Contact Support</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-title-lg text-title-lg mb-md">Newsletter</h4>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md">Get the latest jobs sent to your inbox.</p>
          <div className="flex gap-xs">
            <input className="bg-surface-container border border-outline-variant rounded-lg px-md py-sm focus:ring-secondary focus:border-secondary focus:outline-none w-full text-body-md" placeholder="Email address" type="email" />
            <button className="bg-secondary text-white p-sm rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-lg mt-xl pt-lg border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-md">
        <p className="font-body-md text-body-md text-on-surface-variant">© {new Date().getFullYear()} CareerStream Inc. All rights reserved.</p>
        <div className="flex gap-md">
          <a className="text-outline hover:text-secondary transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
          <a className="text-outline hover:text-secondary transition-colors" href="#"><span className="material-symbols-outlined">share</span></a>
          <a className="text-outline hover:text-secondary transition-colors" href="#"><span className="material-symbols-outlined">alternate_email</span></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
