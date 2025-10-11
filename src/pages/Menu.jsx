/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useCart } from "../contexts/CartContext";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const API_BASE_URL = "https://resturantwebbackend-qtaq.onrender.com";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  const categories = [
    { id: "all", name: "All Items" },
    { id: "chips", name: "Chips" },
    { id: "sausages", name: "Sausages" },
    { id: "drinks", name: "Drinks" },
    { id: "specials", name: "Specials" },
  ];

  useEffect(() => {
    fetchMenuItems();
  }, []);

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredItems(menuItems);
    } else {
      setFilteredItems(
        menuItems.filter((item) => item.category === selectedCategory)
      );
    }
  }, [selectedCategory, menuItems]);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/menu`);
      if (!response.ok) throw new Error("Failed to fetch menu");
      const data = await response.json();
      setMenuItems(data);
    } catch (err) {
      setError("Failed to load menu. Please try again later.");
      console.error("Error fetching menu:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    alert(`${item.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading menu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>{error}</p>
          <button onClick={fetchMenuItems} className="btn-primary mt-4">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-white to-gray-50">
      <motion.div
        className="max-w-7xl mx-auto px-4"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          custom={0.2}
        >
          <h1 className="text-5xl font-extrabold text-gray-800 mb-3">
            Our Menu
          </h1>
          <p className="text-lg text-gray-600">
            Fresh. Crispy. Made with Love.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12 relative"
          variants={fadeUp}
          custom={0.3}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 border ${
                selectedCategory === category.id
                  ? "bg-primary-600 text-black border-primary-600 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {filteredItems.map((item, i) => (
            <motion.div
              key={item._id}
              variants={fadeUp}
              custom={i}
              whileHover={{ scale: 1.03, rotate: 0.5 }}
              className="backdrop-blur-md bg-white/70 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="h-52 bg-gray-200 relative">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    Image Coming Soon
                  </div>
                )}
                {item.isSpecial && (
                  <span className="absolute top-3 left-3 bg-yellow-500 text-yellow-900 text-sm font-semibold px-3 py-1 rounded-full shadow">
                    Today’s Special
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.name}
                  </h3>
                  <span className="text-2xl font-bold text-primary-600">
                    Ksh {item.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{item.description}</p>

                <button
                  onClick={() => handleAddToCart(item)}
                  disabled={!item.isAvailable}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 ${
                    item.isAvailable
                      ? "bg-green-400 text-black hover:bg-primary-700 shadow-md"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {item.isAvailable ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            className="text-center py-16 text-gray-500"
            variants={fadeUp}
          >
            <p className="text-lg">No items found in this category.</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Menu;
