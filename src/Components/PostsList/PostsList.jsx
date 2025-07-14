import React, { useState, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import GlobalLoader from "../Loader/Loader";
import PostVotes from "../PostVotes/PostVotes";
import { motion } from "framer-motion";

const PostsList = ({ selectedTag, searchText }) => {
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("newest");
  const limit = 5;

  const fetchPosts = useCallback(async () => {
    let query = `?page=${page}&limit=${limit}`;
    if (selectedTag) query += `&tag=${selectedTag}`;
    if (sortBy) query += `&sort=${sortBy}`;
    if (searchText) query += `&search=${encodeURIComponent(searchText)}`;
    const res = await axiosSecure.get(`/posts${query}`);
    return res.data;
  }, [page, selectedTag, sortBy, searchText, axiosSecure]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts", page, selectedTag, sortBy, searchText],
    queryFn: fetchPosts,
    refetchOnWindowFocus: false,
    keepPreviousData: true,
  });

  if (isLoading) return <GlobalLoader />;
  if (isError)
    return <p className="text-center text-red-600">Error loading posts</p>;

  const { posts = [], total = 0 } = data;
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="max-w-3xl mx-auto my-8 space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Latest Posts</h2>

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPage(1);
          }}
          className="border rounded px-3 py-1 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="popular">Most Commented</option>
          <option value="upvote">Most Upvoted</option>
          <option value="downvote">Most Downvoted</option>
        </select>
      </div>

      {/* Show no posts found message if empty */}
      {posts.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No posts found matching your criteria.
        </p>
      ) : (
        posts.map((post) => (
          <motion.div
            key={post._id}
            className="bg-base-100 rounded-lg shadow-md hover:shadow-lg transition p-5 border border-gray-200"
            whileHover={{ scale: 1.01 }}
          >
            <Link to={`/posts/${post._id}`} className="hover:underline">
              <h3 className="text-xl font-bold mb-1">{post.title}</h3>
            </Link>
            <div className="flex items-center space-x-2 text-gray-500 text-sm mb-2">
              <img
                src={post.author?.image || "/default-avatar.png"}
                alt={post.author?.name || "Unknown"}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span>By {post.author?.name || "Unknown"}</span>
              <span>•</span>
              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            </div>

            <p className="text-gray-700 mb-3 line-clamp-3">
              {post.contentSnippet}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs cursor-pointer hover:bg-blue-200"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4">
              <PostVotes
                postId={post._id}
                initialUpvotes={post.upvotes}
                initialDownvotes={post.downvotes}
                initialComments={post.comments?.length || 0}
              />

              <Link
                to={`/posts/${post._id}`}
                className="mt-3 sm:mt-0 inline-block text-sm bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition"
              >
                View Details
              </Link>
            </div>
          </motion.div>
        ))
      )}

      {/* Pagination - only show if posts exist */}
      {posts.length > 0 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            className="btn btn-outline btn-sm disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
          >
            Prev
          </button>
          {[...Array(totalPages).keys()].map((p) => (
            <button
              key={p}
              onClick={() => setPage(p + 1)}
              className={`btn btn-sm ${
                p + 1 === page ? "btn-primary" : "btn-outline"
              }`}
            >
              {p + 1}
            </button>
          ))}
          <button
            className="btn btn-outline btn-sm disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PostsList;
