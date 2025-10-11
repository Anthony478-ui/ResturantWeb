/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const AdminLogin = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Invalid credentials");

      const data = await response.json();
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem(
        "adminUser",
        JSON.stringify({ username: data.username, role: data.role })
      );

      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-primary-50 via-white to-primary-100">
      {/* Left Side Visual */}
      <motion.div
        className="hidden md:flex md:w-1/2 items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800 text-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="text-center px-10"
        >
          <h1 className="text-5xl font-extrabold mb-4">Nile Mart Admin</h1>
          <p className="text-lg opacity-90">
            Manage, monitor, and scale your restaurant operations seamlessly.
          </p>
        </motion.div>

        {/* Floating Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_60%)]"></div>
      </motion.div>

      {/* Right Side Login Form */}
      <motion.div
        className="flex w-full md:w-1/2 items-center justify-center p-8"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <motion.div
          className="w-full max-w-md backdrop-blur-md bg-white/80 rounded-2xl shadow-xl p-8 border border-gray-200"
          variants={fadeUp}
        >
          <motion.div
            className="text-center mb-8"
            variants={fadeUp}
            custom={0.2}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back 👋
            </h2>
            <p className="text-gray-600">
              Sign in to access your admin dashboard
            </p>
          </motion.div>

          {error && (
            <motion.div
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6"
              variants={fadeUp}
              custom={0.3}
            >
              {error}
            </motion.div>
          )}

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            variants={fadeUp}
            custom={0.4}
          >
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/70 backdrop-blur-sm"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/70 backdrop-blur-sm"
                placeholder="Enter your password"
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 rounded-lg font-semibold text-black transition-all duration-300 shadow-md ${
                loading
                  ? "bg-green-500 cursor-not-allowed"
                  : "bg-green-500 hover:bg-primary-700"
              }`}
            >
              {loading ? "Signing In..." : "Sign In"}
            </motion.button>
          </motion.form>

          <motion.p
            className="text-center text-sm text-gray-500 mt-6"
            variants={fadeUp}
            custom={0.6}
          >
            © {new Date().getFullYear()} Nile Mart — Admin Panel
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
