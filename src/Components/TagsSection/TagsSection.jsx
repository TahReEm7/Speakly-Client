import React, { useState } from "react";

const TagsSection = () => {
  const tags = ["All","tech", "general", "others", "random"];
  const [activeTag, setActiveTag] = useState(null);

  const handleTagClick = (tag) => {
    setActiveTag(tag);
    // Later: replace with API call or context state update
    console.log("Filter by tag:", tag);
  };

  return (
    <section className="bg-base-100 p-4 rounded text-center shadow-md">
      <h2 className="text-lg font-semibold mb-3">Browse by Tags</h2>
      <div className="flex flex-wrap gap-3 max-w-7xl mx-auto justify-center">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition ${
              activeTag === tag
                ? "bg-primary text-white"
                : "bg-base-200 hover:bg-primary hover:text-white"
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>
    </section>
  );
};

export default TagsSection;
