import React, { useState, useEffect } from "react";
import { useCart } from "../contexts/CartContext";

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
      const response = await fetch("/api/menu");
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
    // Show a quick confirmation (you could add a toast notification here)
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
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Menu</h1>
          <p className="text-xl text-gray-600">
            Delicious food made fresh daily
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                selectedCategory === category.id
                  ? "bg-primary-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item._id} className="card p-6">
              {/* Item Image */}
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center text-gray-500">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  "Image Coming Soon"
                )}
              </div>

              {/* Item Details */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>
                <span className="text-2xl font-bold text-primary-600">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">
                {item.description}
              </p>

              {/* Special Badge */}
              {item.isSpecial && (
                <span className="inline-block bg-yellow-500 text-yellow-900 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  Today's Special
                </span>
              )}

              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart(item)}
                disabled={!item.isAvailable}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors duration-200 ${
                  item.isAvailable
                    ? "btn-primary"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {item.isAvailable ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No items found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
