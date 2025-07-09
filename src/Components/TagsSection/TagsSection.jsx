import React from "react";

const TagsSection = ({ selectedTag, setSelectedTag }) => {
  const tags = ["javascript", "react", "mongodb", "firebase", "auth", "nodejs", "express", "webdev", "css", "html", "frontend", "backend", "fullstack", "api", "graphql", "typescript", "redux", "vue", "angular"];

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="text-center mb-4">
        <h2 className="text-xl font-semibold text-base-content">Search by Tags</h2>
        <p className="text-sm text-gray-500">Click on a tag to filter related posts</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setSelectedTag(null)}
          className={`px-4 py-1.5 text-sm rounded-full transition-all border 
            ${!selectedTag
              ? "bg-primary text-white border-primary"
              : "bg-base-200 text-base-content hover:bg-base-300"}`}
        >
          All
        </button>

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
    </section>
  );
};

export default TagsSection;
