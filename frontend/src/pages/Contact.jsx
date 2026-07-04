import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";
import about_img from "../assets/about/about_img.avif";
import API from "../utils/api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMsg(null);

    try {
      const response = await API.post("/cms/contact", {
        name: formData.name,
        email: formData.email,
        mobileNumber: formData.mobile,
        subject: formData.subject,
        message: formData.message,
      });

      if (response.data.success) {
        setStatusMsg({ type: "success", text: "Thank you for contacting us! We will get back to you soon." });
        setFormData({
          name: "",
          email: "",
          mobile: "",
          subject: "",
          message: "",
        });
      } else {
        setStatusMsg({ type: "error", text: response.data.message || "Failed to send message. Please try again." });
      }
    } catch (error) {
      console.error("Contact submit error:", error);
      setStatusMsg({
        type: "error",
        text: error.response?.data?.message || "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#fffcf9] text-gray-900 min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={about_img}
            alt="Contact Hero"
            className="w-full h-full object-cover brightness-[0.8]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-black/70"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <span className="text-amber-400 font-semibold tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-lg italic">
            Contact Us
          </h1>
          <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
        </div>
      </section>

      {/* Contact Content Section */}
      <section className="py-15 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Company Details */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-serif mb-4 text-gray-900">
                Connect With Us
              </h2>
              <p className="text-gray-600 leading-relaxed max-w-md">
                Whether you have a question about our rooms, restaurant bookings, or event planning, our team is here to assist you 24/7.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-amber-50 hover:shadow-md transition-shadow">
                <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                  <FaMapMarkerAlt size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Our Address</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    123 Luxury Lane, Heritage District,<br />
                    City Center, 560001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-amber-50 hover:shadow-md transition-shadow">
                <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                  <FaPhoneAlt size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Phone Number</h4>
                  <p className="text-gray-500 text-sm">+1 (234) 567-8900</p>
                  <p className="text-gray-500 text-sm">+1 (234) 567-8901</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-amber-50 hover:shadow-md transition-shadow">
                <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                  <FaEnvelope size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email ID</h4>
                  <p className="text-gray-500 text-sm">info@hms-luxury.com</p>
                  <p className="text-gray-500 text-sm">support@hms-luxury.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-amber-50 hover:shadow-md transition-shadow">
                <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                  <FaClock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Working Hours</h4>
                  <p className="text-gray-500 text-sm">Opening: 09:00 AM</p>
                  <p className="text-gray-500 text-sm">Closing: 11:00 PM</p>
                </div>
              </div>
            </div>

            
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-amber-900/5 border border-amber-100">
            <h3 className="text-2xl font-serif mb-8 text-gray-900">Send us a Message</h3>
            
            {statusMsg && (
              <div
                className={`p-4 rounded-2xl mb-6 text-sm font-semibold flex items-center gap-3 ${
                  statusMsg.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {statusMsg.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 ml-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 ml-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="Your Email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 ml-1">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    minLength={10}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Please enter a valid 10-digit mobile number"
                    onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="Enter 10 digit number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 ml-1">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="Subject"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-600 ml-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                {!isSubmitting && <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Integration */}
      <section className="h-125 w-full  bg-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29945.25621234434!2d85.81369109093605!3d20.252321399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a7372eab99bb%3A0xf5af9c97c132954d!2sOTDC%20Restaurant%2C%20Bhubaneswar!5e0!3m2!1sen!2sin!4v1778739995426!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
      </section>

      

      {/* CTA Footer */}
      <section className="py-15 bg-[#1a1a1a] text-center px-4 border-t border-amber-900/20">
        <h2 className="text-3xl md:text-4xl font-serif text-amber-500 mb-8">
          Experience the Best in Hospitality
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/booking">
            <button className="bg-amber-600 text-white px-10 py-4 rounded-full font-bold hover:bg-amber-700 transition-colors duration-300">
              Book a Room
            </button>
          </Link>
          <button className="border border-amber-600 text-amber-600 px-10 py-4 rounded-full font-bold hover:bg-amber-600 hover:text-white transition-colors duration-300">
            Reserve a Table
          </button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
