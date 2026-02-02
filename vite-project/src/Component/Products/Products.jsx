import React, { useState } from "react";
import Heading from "../Heading/Heading";
import product from "./Productlist";
import Card from "../Card/Card";
import { Link } from "react-router-dom";
import Allproduct from "../Allproduct/Allproduct";

const Products = () => {
  const categories = ["All", "fruits", "vegetable", "dairy", "meat"];
  const [activeTab, setActiveTab] = useState("All");

  let filteredItems =
    activeTab === "All"
      ? product
      : product.filter((item) => item.category === activeTab);

  const renderCards = filteredItems.slice(0,8).map((product) => {
    return <Card image={product.image} title={product.title}    price={product.price}/>;
  });

  return (
    <section>
      <div className="max-w-6xl mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Products" />

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-5 py-2 text-lg rounded-lg cursor-pointer ${
                activeTab === category
                  ? "bg-linear-to-b from-orange-400 to-orange-500 text-white"
                  : "bg-zinc-100"
              }`}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Listing */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-9 mt-20">
          {" "}
          {renderCards}
        </div>

        <div className="mt-15 mx-auto w-fit">
          <Link
            to="/allproduct"
            className="bg-linear-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
