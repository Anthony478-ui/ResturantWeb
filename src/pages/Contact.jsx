import React, { useState } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: "📞",
      title: "Phone",
      details: "(555) 123-4567",
      description: "Call us for quick questions or phone orders",
    },
    {
      icon: "✉️",
      title: "Email",
      details: "hello@campusbites.com",
      description: "Send us an email and we'll respond within 24 hours",
    },
    {
      icon: "📍",
      title: "Visit Us",
      details: "123 University Avenue",
      description: "Stop by our location near campus",
    },
    {
      icon: "🕒",
      title: "Hours",
      details: "See opening times",
      description: "We're open late to accommodate student schedules",
    },
  ];

  const faqs = [
    {
      question: "Do you offer student discounts?",
      answer:
        "Yes! We offer a 10% discount for all university students with a valid student ID.",
    },
    {
      question: "Can I place large orders for events?",
      answer:
        "Absolutely! We cater for student organization events, study groups, and campus activities. Contact us for bulk pricing.",
    },
    {
      question: "Do you deliver?",
      answer:
        "Currently we offer pickup only, but we're working on delivery options. Our location is conveniently close to campus for easy pickup.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, credit/debit cards, and mobile money payments for your convenience.",
    },
    {
      question: "Can I modify my order after placing it?",
      answer:
        "Please contact us immediately if you need to modify your order. We'll do our best to accommodate changes before we start preparing your food.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            We'd love to hear from you. Reach out with any questions or
            feedback!
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Contact Methods
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="text-center p-6 card hover:shadow-lg transition-shadow duration-200"
              >
                <div className="text-4xl mb-4">{method.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {method.title}
                </h3>
                <p className="text-primary-600 font-medium mb-2">
                  {method.details}
                </p>
                <p className="text-gray-600 text-sm">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Send us a Message
              </h2>

              {submitStatus === "success" && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
                  Thank you for your message! We'll get back to you within 24
                  hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="catering">Catering/Event Order</option>
                    <option value="feedback">Feedback</option>
                    <option value="complaint">Complaint</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors duration-200 ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-primary-600 hover:bg-primary-700"
                  }`}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* Location & Hours */}
            <div className="space-y-8">
              {/* Location Map */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Find Us
                </h3>
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center text-gray-500 mb-4">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📍</div>
                    <p>Interactive Map</p>
                    <p className="text-sm">123 University Avenue</p>
                  </div>
                </div>
                <div className="space-y-2 text-gray-600">
                  <p>
                    <strong>Address:</strong> 123 University Avenue, Campus Town
                  </p>
                  <p>
                    <strong>Landmark:</strong> Next to the Student Union
                    Building
                  </p>
                  <p>
                    <strong>Parking:</strong> Street parking available
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Opening Hours
                </h3>
                <div className="space-y-3">
                  {[
                    { day: "Monday - Friday", hours: "7:00 AM - 10:00 PM" },
                    { day: "Saturday", hours: "8:00 AM - 11:00 PM" },
                    { day: "Sunday", hours: "9:00 AM - 9:00 PM" },
                  ].map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                    >
                      <span className="font-medium text-gray-700">
                        {schedule.day}
                      </span>
                      <span className="text-primary-600 font-semibold">
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-800 text-sm">
                    <strong>Holiday Hours:</strong> We may have reduced hours
                    during university breaks. Please call ahead to confirm.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-start">
                  <span className="text-primary-600 mr-3">Q:</span>
                  {faq.question}
                </h3>
                <p className="text-gray-600 flex items-start">
                  <span className="text-green-600 mr-3 font-semibold">A:</span>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">
              Still have questions? We're here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:5551234567" className="btn-primary">
                Call Us Now
              </a>
              <Link to="/menu" className="btn-secondary">
                Browse Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Place an Order?</h2>
          <p className="text-xl mb-8 opacity-90">
            Skip the line and order online for quick pickup!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg"
            >
              Order Now
            </Link>
            <a
              href="tel:5551234567"
              className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg"
            >
              Call to Order
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
