import React, { useState } from "react";

const BannerSection = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm.trim());
  };

  return (
    <section className="bg-base-100 p-8 shadow-md">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">
          Search Posts by Tags
        </h1>
        <p className="mb-6 text-gray-400">
          Enter tags to find relevant posts. Separate multiple tags with commas.
        </p>
        <form onSubmit={handleSubmit} className="flex justify-center gap-3">
          <input
            type="text"
            placeholder="e.g. tech, general, others"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-2/3 p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary transition"
          />
          <button
            type="submit"
            className="bg-primary text-white px-6 rounded hover:bg-primary-dark transition"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default BannerSection;
