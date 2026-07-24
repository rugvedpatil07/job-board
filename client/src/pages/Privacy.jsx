import React from 'react';

const Privacy = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
      
      <div className="prose prose-blue max-w-none text-gray-700 space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when you create or modify your account, 
            request on-demand services, contact customer support, or otherwise communicate with us. This information 
            may include: name, email, phone number, postal address, profile picture, payment method, items requested, 
            delivery notes, and other information you choose to provide.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
          <p>
            We may use the information we collect about you to:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Provide, maintain, and improve our services, including facilitating payments and sending receipts.</li>
            <li>Perform internal operations necessary to provide our services.</li>
            <li>Send you communications we think will be of interest to you, including information about products, services, promotions, and news.</li>
            <li>Personalize and improve the services, including providing or recommending features, content, social connections, and advertisements.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Sharing of Information</h2>
          <p>
            We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information. 
            This does not include trusted third parties who assist us in operating our website, conducting our business, 
            or servicing you, so long as those parties agree to keep this information confidential.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Your Choices</h2>
          <p>
            You may correct your account information at any time by logging into your online or in-app account. 
            If you wish to cancel your account, please email us, but note that we may retain certain information 
            as required by law or for legitimate business purposes.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
