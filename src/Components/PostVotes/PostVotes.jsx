import React, { useState } from "react";
import { FaArrowUp, FaArrowDown, FaComment } from "react-icons/fa";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const PostVotes = ({
  postId,
  initialUpvotes = 0,
  initialDownvotes = 0,
  initialComments = 0,
}) => {
  const [userVote, setUserVote] = useState(0);
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [downvotes, setDownvotes] = useState(initialDownvotes);
  const [loading, setLoading] = useState(false);
  const axiosSecure = useAxiosSecure();

  const handleVote = async (vote) => {
    if (loading) return; // prevent multiple clicks while loading
    setLoading(true);
    try {
      if (userVote === vote) {
        // Undo vote
        vote === 1 ? setUpvotes((u) => u - 1) : setDownvotes((d) => d - 1);
        setUserVote(0);
        await axiosSecure.post(`/posts/${postId}/vote`, { vote: 0 });
      } else {
        if (vote === 1) {
          setUpvotes((u) => u + 1);
          if (userVote === -1) setDownvotes((d) => d - 1);
        } else {
          setDownvotes((d) => d + 1);
          if (userVote === 1) setUpvotes((u) => u - 1);
        }
        setUserVote(vote);
        await axiosSecure.post(`/posts/${postId}/vote`, { vote });
      }
    } catch (error) {
      // Optionally handle error here (toast, alert, etc)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center space-x-4 select-none w-auto">
      {/* Upvote */}
      <button
        onClick={() => handleVote(1)}
        disabled={loading}
        aria-label="Upvote"
        aria-pressed={userVote === 1}
        className={`flex items-center space-x-1 hover:text-green-600 ${
          userVote === 1 ? "text-green-600 font-semibold" : "text-gray-600"
        }`}
      >
        <FaArrowUp />
        <span>{upvotes}</span>
      </button>

      {/* Downvote */}
      <button
        onClick={() => handleVote(-1)}
        disabled={loading}
        aria-label="Downvote"
        aria-pressed={userVote === -1}
        className={`flex items-center space-x-1 hover:text-red-600 ${
          userVote === -1 ? "text-red-600 font-semibold" : "text-gray-600"
        }`}
      >
        <FaArrowDown />
        <span>{downvotes}</span>
      </button>

      {/* Comment Count */}
      <div className="flex items-center space-x-1 text-blue-600 cursor-default select-text">
        <FaComment />
        <span>{initialComments}</span>
      </div>
    </div>
  );
};

export default PostVotes;
