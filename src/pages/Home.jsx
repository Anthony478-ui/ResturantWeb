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
      description: "Quick preparation for busy students and staff.",
    },
    {
      icon: "💰",
      title: "Student Discounts",
      description: "Exclusive prices for campus students every day.",
    },
    {
      icon: "📱",
      title: "Easy Ordering",
      description: "Order online and pick up when ready — no waiting lines.",
    },
  ];

  return (
    <div className="font-sans text-gray-800 bg-gradient-to-b from-amber-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-400 to-amber-600 text-white py-24 text-center shadow-lg">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight drop-shadow-lg">
            Campus Bites
          </h1>
          <p className="text-lg md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Hot chips, juicy sausages, and refreshing drinks — right next to
            campus.
          </p>
          <div className="flex justify-center gap-6">
            <Link
              to="/menu"
              className="px-8 py-3 rounded-full text-lg font-semibold bg-white text-amber-700 hover:bg-amber-100 transition-all shadow-md"
            >
              Order Now
            </Link>
            <Link
              to="/menu"
              className="px-8 py-3 rounded-full text-lg font-semibold border-2 border-white hover:bg-white/10 transition-all"
            >
              View Menu
            </Link>
          </div>
        </div>

        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
          <svg
            className="relative block w-full h-16 text-white"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44C216.05,77.52,108.81,95,0,95V0H1200V95c-116.05,0-232.11-18.24-347.89-38.56C701.22,35.38,561.39,27,421.57,37.81,388.07,40.43,354.63,46.67,321.39,56.44Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-amber-100 py-4 text-center shadow-sm border-t border-b border-amber-200">
        <p className="text-lg font-semibold text-amber-800 animate-pulse">
          🎉 Today's Special: Large Chips + Sausage + Drink Combo – Only $8.99!
          🎉
        </p>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800">
            Why Choose <span className="text-amber-600">Campus Bites?</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg p-8 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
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
      <section className="py-20 bg-amber-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Opening Hours */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-800">
              Opening Hours
            </h2>
            <div className="space-y-4">
              {openingHours.map((schedule, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                  <span className="font-semibold">{schedule.day}</span>
                  <span className="text-amber-700 font-medium">
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Find Us</h2>
            <div className="bg-white p-8 rounded-xl shadow-md space-y-5">
              <div className="flex items-center gap-3 text-gray-700">
                <span className="text-amber-600 text-xl">📍</span>
                <span>123 University Avenue, Campus Town</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="text-amber-600 text-xl">📞</span>
                <span>(555) 123-4567</span>
              </div>
              <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center text-gray-500">
                Google Maps Location
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
