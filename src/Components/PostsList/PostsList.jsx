import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import GlobalLoader from "../Loader/Loader";
import PostVotes from "../PostVotes/PostVotes";

const PostsList = ({ selectedTag, searchText }) => {
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("newest");
  const limit = 5;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts", page, selectedTag, sortBy, searchText],
    queryFn: async () => {
      let query = `?page=${page}&limit=${limit}`;
      if (selectedTag) query += `&tag=${selectedTag}`;
      if (sortBy) query += `&sort=${sortBy}`;
      if (searchText) query += `&search=${encodeURIComponent(searchText)}`;
      const res = await axiosSecure.get(`/posts${query}`);
      return res.data;
    },
    refetchOnWindowFocus: false,
    keepPreviousData: true,
  });

  if (isLoading) return <GlobalLoader />;
  if (isError) return <p>Error loading posts</p>;

  const { posts = [], total = 0 } = data;
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="mx-auto my-5 space-y-6 max-w-4xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Latest Posts</h2>

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPage(1);
          }}
          className="select select-sm select-bordered"
        >
          <option value="newest">Sort: Newest</option>
          <option value="top">Sort: Most Upvoted</option>
        </select>
      </div>

      {posts.map((post) => (
        <Link
          key={post._id}
          to={`/posts/${post._id}`}
          className="flex bg-base-100 shadow rounded-lg p-4 hover:shadow-md transition"
        >
          <PostVotes
            postId={post._id}
            initialUpvotes={post.upvotes}
            initialDownvotes={post.downvotes}
            initialComments={post.comments?.length || 0}
          />
          <div className="ml-4 flex-1">
            <h3 className="font-bold text-lg mb-1">{post.title}</h3>
            <p className="text-sm text-gray-600">By {post.author?.name}</p>
            <div className="flex flex-wrap gap-2 mt-2 mb-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <p className="text-gray-700">{post.contentSnippet}</p>
            <div className="text-xs text-gray-500 mt-2">
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </div>
        </Link>
      ))}

      <div className="flex justify-center gap-2 mt-6">
        <button
          className="btn btn-sm btn-outline"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          Prev
        </button>
        {[...Array(totalPages).keys()].map((p) => (
          <button
            key={p}
            className={`btn btn-sm ${p + 1 === page ? "btn-primary" : "btn-outline"}`}
            onClick={() => setPage(p + 1)}
          >
            {p + 1}
          </button>
        ))}
        <button
          className="btn btn-sm btn-outline"
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PostsList;