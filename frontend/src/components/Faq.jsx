import { useState } from 'react';
import { CiCirclePlus, CiCircleMinus } from 'react-icons/ci';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How can I book a room at HMS?",
      answer: "Booking is simple! You can click the 'Book Your Stay' button on the home page, browse our Rooms section, and complete the booking form with your details and ID proof."
    },
    {
      question: "Is breakfast included in the room price?",
      answer: "Yes, we provide a complimentary gourmet breakfast buffet for all our guests from 7:00 AM to 10:30 AM at our signature restaurant."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Reservations can be cancelled free of charge up to 24 hours before your scheduled check-in time. Late cancellations may incur a fee equal to one night's stay."
    },
    {
      question: "Do you offer airport shuttle services?",
      answer: "Absolutely! We provide premium airport pick-up and drop-off services. You can request this during your booking or by contacting our concierge 24 hours in advance."
    },
    {
      question: "Are there any vegetarian or vegan options in the restaurant?",
      answer: "Our restaurant offers a wide variety of vegetarian, vegan, and gluten-free options. Our chefs are also happy to accommodate any specific dietary requirements upon request."
    },
    {
      question: "Is there secure parking available?",
      answer: "Yes, we offer 24/7 secure, complimentary parking for all our hotel and restaurant guests, including valet service."
    }
  ];

  return (
    <section className="py-15 px-6 lg:px-24 bg-white font-geist">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked <span className="text-[#0f7d12]">Questions</span></h2>
          <p className="text-gray-500">Everything you need to know about your stay and our services. Can't find the answer? Contact our support team.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl transition-all duration-300 ${openIndex === index ? 'border-violet-200 bg-violet-50/30' : 'border-zinc-100'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`text-lg font-semibold transition-colors ${openIndex === index ? 'text-[#0f7d12]' : 'text-gray-900'}`}>
                  {faq.question}
                </span>
                <span className="text-[#0f7d12] shrink-0 ml-4">
                  {openIndex === index ? <CiCircleMinus size={28} /> : <CiCirclePlus size={28} />}
                </span>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-violet-100/50">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
