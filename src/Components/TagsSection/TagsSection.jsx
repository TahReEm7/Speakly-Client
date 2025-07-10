import React from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const TagsSection = ({ selectedTag, setSelectedTag }) => {
  const axiosSecure = useAxiosSecure();

  const { data: tags = [], isLoading, isError } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => {
      const res = await axiosSecure.get("/tags");
      return res.data; // Expecting ["react", "firebase", "css"]
    },
  });

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="text-center mb-4">
        <h2 className="text-xl font-semibold text-base-content">Search by Tags</h2>
        <p className="text-sm text-gray-500">Click on a tag to filter related posts</p>
      </div>

      {isLoading ? (
        <p className="text-center text-gray-500">Loading tags...</p>
      ) : isError ? (
        <p className="text-center text-red-500">Failed to load tags.</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-3">
          {/* All Button */}
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-1.5 text-sm rounded-full transition-all border 
              ${!selectedTag
                ? "bg-primary text-white border-primary"
                : "bg-base-200 text-base-content hover:bg-base-300"}`}
          >
            All
          </button>

          {/* Tag Buttons from plain string array */}
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 text-sm rounded-full transition-all border 
                ${selectedTag === tag
                  ? "bg-primary text-white border-primary"
                  : "bg-base-200 text-base-content hover:bg-base-300"}`}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default TagsSection;
