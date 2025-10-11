import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const openingHours = [
    { day: "Monday - Friday", hours: "7:00 AM - 10:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 11:00 PM" },
    { day: "Sunday", hours: "9:00 AM - 9:00 PM" },
  ];

  const features = [
    {
      icon: "🚀",
      title: "Fast Service",
      description: "Quick preparation for busy students and staff",
    },
    {
      icon: "💰",
      title: "Student Discounts",
      description: "Special prices for university students",
    },
    {
      icon: "📱",
      title: "Easy Ordering",
      description: "Order online and pick up when ready",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl text-amber-400 md:text-6xl font-bold mb-6">
            Campus Bites
          </h1>
          <p className="text-xl text-black md:text-2xl mb-8 opacity-90">
            Delicious chips, sausages, and drinks right next to campus
          </p>
          <div className="space-x-4">
            <Link
              to="/menu"
              className="btn-primary rounded-2xl bg-amber-400 text-primary-600 hover:bg-amber-500 text-lg text-black"
            >
              Order Now
            </Link>
            <Link
              to="/menu"
              className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-yellow-500 text-yellow-900 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-semibold text-lg">
            🎉 Today's Special: Large Chips + Sausage + Drink Combo - Only
            $8.99! 🎉
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Choose Campus Bites?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 card">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opening Hours & Location */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Opening Hours */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-gray-800">
                Opening Hours
              </h2>
              <div className="space-y-4">
                {openingHours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-4 bg-white rounded-lg shadow"
                  >
                    <span className="font-semibold text-gray-800">
                      {schedule.day}
                    </span>
                    <span className="text-primary-600 font-medium">
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Contact */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-gray-800">Find Us</h2>
              <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <div className="flex items-center space-x-3">
                  <svg
                    className="w-5 h-5 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>123 University Avenue, Campus Town</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg
                    className="w-5 h-5 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>(555) 123-4567</span>
                </div>
                {/* Simple Map Placeholder */}
                <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center text-gray-500">
                  Google Maps Location
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
