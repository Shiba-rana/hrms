const PrivacyPolicy = () => {
  return (
    <div className="bg-white min-h-screen py-16 px-6 sm:px-12 lg:px-24 xl:px-48 font-geist">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 border-b pb-4">
          Privacy <span className="text">Policy</span>
        </h1>
        
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
            <p>
              Welcome to HMS (Hotel Management System). We value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Information We Collect</h2>
            <p className="mb-4">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact information (name, email address, phone number, address).</li>
              <li>Booking details (room preferences, check-in/out dates, special requests).</li>
              <li>Payment information (credit card details, billing address).</li>
              <li>Identification documents (ID proofs for check-in verification).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="mb-4">We use the collected information for various purposes, such as:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Processing and confirming your hotel and restaurant bookings.</li>
              <li>Providing personalized hospitality services.</li>
              <li>Sending booking confirmations, updates, and promotional offers.</li>
              <li>Improving our website and overall customer experience.</li>
              <li>Complying with legal and regulatory requirements.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or alteration. Our system uses secure servers and encryption protocols to handle sensitive data like payment information and ID proofs.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Third-Party Sharing</h2>
            <p>
              We do not sell your personal data. We may share information with trusted third-party service providers (like payment processors) only to the extent necessary to provide our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Cookies</h2>
            <p>
              Our website uses cookies to enhance your browsing experience, remember your preferences, and analyze site traffic. You can manage cookie settings through your browser.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at <span className="text-violet-600 font-medium">privacy@hrmsluxury.com</span>.
            </p>
          </section>

          <p className="text-sm text-gray-500 pt-8 border-t">
            Last Updated: May 14, 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
