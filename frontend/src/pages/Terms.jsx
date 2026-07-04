const Terms = () => {
  return (
    <div className="bg-white min-h-screen py-16 px-6 sm:px-12 lg:px-24 xl:px-48 font-geist">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 border-b pb-4">
          Terms & <span className="text-[#E0724A]">Conditions</span>
        </h1>
        
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the HMS (Hotel Management System) website and services, you agree to be bound by these Terms & Conditions. If you do not agree, please refrain from using our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Booking and Reservations</h2>
            <p className="mb-4">When making a booking via our platform:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You must provide accurate and complete information.</li>
              <li>Reservations are subject to availability and confirmation.</li>
              <li>Valid identification is required at the time of check-in.</li>
              <li>The minimum age for room booking is 18 years.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Payment and Cancellation</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Payments must be made in the currency specified during booking.</li>
              <li>Cancellation policies vary by room type and booking period. Please refer to your specific booking confirmation.</li>
              <li>Refunds, if applicable, will be processed according to our standard refund timeline.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Guest Conduct</h2>
            <p>
              Guests are expected to conduct themselves in a respectful manner. Any damage to hotel property, illegal activities, or disturbance to other guests may lead to immediate eviction without refund and legal action.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Restaurant Services</h2>
            <p>
              Table bookings are held for a maximum of 15 minutes past the reserved time. Kitchen orders are subject to availability of ingredients. Any food allergies must be communicated to the staff before ordering.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Limitation of Liability</h2>
            <p>
              HMS shall not be liable for any indirect, incidental, or consequential damages arising out of the use of our services or website. We strive for 100% service uptime but do not guarantee uninterrupted access.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Amendments</h2>
            <p>
              We reserve the right to modify these Terms & Conditions at any time. Continued use of the website after such changes constitutes acceptance of the new terms.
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

export default Terms;
