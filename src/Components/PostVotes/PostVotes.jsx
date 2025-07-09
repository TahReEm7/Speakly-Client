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
  const axiosSecure = useAxiosSecure();

  const handleVote = async (vote) => {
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
  };

  return (
    <div className="flex flex-col items-center w-20 text-gray-600 space-y-3 select-none">
      {/* Upvote */}
      <button
        onClick={() => handleVote(1)}
        className={`flex items-center space-x-2 hover:text-green-600 ${
          userVote === 1 ? "text-green-600 font-semibold" : ""
        }`}
        aria-label="Upvote"
      >
        <FaArrowUp />
        <span>{upvotes}</span>
      </button>

      {/* Downvote */}
      <button
        onClick={() => handleVote(-1)}
        className={`flex items-center space-x-2 hover:text-red-600 ${
          userVote === -1 ? "text-red-600 font-semibold" : ""
        }`}
        aria-label="Downvote"
      >
        <FaArrowDown />
        <span>{downvotes}</span>
      </button>

      {/* Comment Count */}
      <div className="flex items-center space-x-2 text-blue-600 cursor-default">
        <FaComment />
        <span>{initialComments}</span>
      </div>
    </div>
  );
};

export default PostVotes;
