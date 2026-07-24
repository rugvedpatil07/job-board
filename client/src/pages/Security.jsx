import React from 'react';

const Security = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Security & Trust</h1>
      
      <div className="prose prose-blue max-w-none text-gray-700 space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Commitment to Security</h2>
          <p>
            At CareerStream, the security of your data is our highest priority. We employ industry-standard 
            security measures to ensure that your personal information, resumes, and company details are protected 
            at all times.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Encryption</h2>
          <p>
            All data transmitted between your browser and our servers is encrypted using standard HTTPS/TLS protocols. 
            This ensures that your sensitive information cannot be intercepted by third parties during transmission.
            Passwords are cryptographically hashed using bcrypt before being stored in our databases.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Infrastructure Security</h2>
          <p>
            Our infrastructure is hosted on secure, world-class cloud providers (Render & Vercel) that maintain 
            strict physical and network security protocols. We regularly update our systems to patch vulnerabilities 
            and maintain compliance with the latest security standards.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Reporting Vulnerabilities</h2>
          <p>
            If you are a security researcher and have discovered a security vulnerability in our platform, 
            we appreciate your help in disclosing it to us in a responsible manner. Please contact our 
            security team directly at security@careerstream.example.com.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Security;
