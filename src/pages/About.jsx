import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Head Chef & Owner",
      description:
        "With over 10 years of culinary experience, Sarah brings passion and creativity to every dish.",
      image: "👩‍🍳",
    },
    {
      name: "Mike Chen",
      role: "Restaurant Manager",
      description:
        "Mike ensures everything runs smoothly and our customers have the best experience possible.",
      image: "👨‍💼",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Customer Service",
      description:
        "Emily and her team make sure every order is perfect and every customer is happy.",
      image: "👩‍💻",
    },
  ];

  const values = [
    {
      icon: "🌱",
      title: "Fresh Ingredients",
      description:
        "We source locally and use only the freshest ingredients for all our dishes.",
    },
    {
      icon: "⚡",
      title: "Quick Service",
      description:
        "Perfect for busy students and staff - we prepare your food quickly without compromising quality.",
    },
    {
      icon: "💰",
      title: "Great Value",
      description:
        "Delicious food at prices that won't break a student budget.",
    },
    {
      icon: "❤️",
      title: "Community Focus",
      description:
        "We're proud to be part of the university community and support local initiatives.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Story</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Serving the university community with delicious, affordable food
              since 2018
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Welcome to Campus Bites
              </h2>
              <div className="space-y-4 text-gray-600">
                <p className="text-lg">
                  Founded in 2018 by university alumni Sarah Johnson, Campus
                  Bites was born from a simple idea: students deserve great food
                  that's both delicious and affordable.
                </p>
                <p>
                  As former students ourselves, we understand the challenges of
                  balancing studies, social life, and budget. That's why we
                  created a place where quality meets convenience.
                </p>
                <p>
                  Located just steps from campus, we've become a favorite spot
                  for students, lecturers, and locals alike. Our menu focuses on
                  classic comfort foods - perfectly cooked chips, juicy
                  sausages, and refreshing drinks - all made with care and
                  served with a smile.
                </p>
                <p>
                  We're more than just a restaurant; we're part of the
                  university community. From supporting student events to
                  providing a welcoming space for study groups, we're committed
                  to being your campus kitchen.
                </p>
              </div>
              <div className="mt-8 flex space-x-4">
                <Link to="/menu" className="btn-primary">
                  View Our Menu
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Get In Touch
                </Link>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-100 p-6 rounded-lg text-center">
                  <div className="text-3xl font-bold text-primary-600">5+</div>
                  <div className="text-gray-600 mt-2">Years Serving</div>
                </div>
                <div className="bg-green-100 p-6 rounded-lg text-center">
                  <div className="text-3xl font-bold text-green-600">10K+</div>
                  <div className="text-gray-600 mt-2">Happy Customers</div>
                </div>
                <div className="bg-blue-100 p-6 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-600">24/7</div>
                  <div className="text-gray-600 mt-2">Online Ordering</div>
                </div>
                <div className="bg-yellow-100 p-6 rounded-lg text-center">
                  <div className="text-3xl font-bold text-yellow-600">98%</div>
                  <div className="text-gray-600 mt-2">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 card hover:transform hover:scale-105 transition-transform duration-200"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-200"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Involvement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">
              Part of the Campus Community
            </h2>
            <p className="text-xl mb-6 opacity-90">
              We're proud to support university events, student organizations,
              and campus initiatives.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <div className="text-2xl font-bold">Student Discount</div>
                <p>10% off for all university students with valid ID</p>
              </div>
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <div className="text-2xl font-bold">Club Support</div>
                <p>Special pricing for student organization events</p>
              </div>
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <div className="text-2xl font-bold">Catering</div>
                <p>Available for campus events and meetings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Taste the Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers who make Campus Bites their
            go-to spot for great food.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-100"
            >
              Order Now
            </Link>
            <Link
              to="/contact"
              className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-gray-900"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
