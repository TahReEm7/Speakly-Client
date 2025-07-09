import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaArrowUp,
  FaArrowDown,
  FaShareAlt,
  FaCommentDots,
} from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../context/AuthContext"; // Adjust the path
import GlobalLoader from "../../Components/Loader/Loader";

const PostDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  console.log(user);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [upvotes, setUpvotes] = useState(0);
  const [downvotes, setDownvotes] = useState(0);
  const [userVote, setUserVote] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
const [editedText, setEditedText] = useState("");

const handleEditComment = async (commentId) => {
  try {
    const res = await axiosSecure.patch(`/posts/${id}/comments/${commentId}`, {
      comment: editedText,
    });
    if (res.data?.modifiedCount === 1) {
      setComments((prev) =>
        prev.map((c) =>
          c._id === commentId ? { ...c, comment: editedText } : c
        )
      );
      setEditingCommentId(null);
      setEditedText("");
    }
  } catch (err) {
    console.error("Failed to edit comment:", err);
  }
};

const handleDeleteComment = async (commentId) => {
  const confirm = window.confirm("Delete this comment?");
  if (!confirm) return;
  try {
    const res = await axiosSecure.delete(
      `/posts/${id}/comments/${commentId}`
    );
    if (res.data?.modifiedCount === 1) {
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    }
  } catch (err) {
    console.error("Failed to delete comment:", err);
  }
};


  useEffect(() => {
    if (!id) return;

    axiosSecure
      .get(`/posts/${id}`)
      .then((res) => {
        setPost(res.data);
        setUpvotes(res.data.upvotes || 0);
        setDownvotes(res.data.downvotes || 0);
        setComments(res.data.comments || []);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [id, axiosSecure]);

  const handleVote = async (type) => {
    if (!user) return navigate("/login");

    try {
      if (type === "up") {
        await axiosSecure.patch(`/posts/upvote/${id}`);
        setUpvotes((prev) => prev + 1);
        if (userVote === "down") setDownvotes((prev) => prev - 1);
        setUserVote("up");
      } else {
        await axiosSecure.patch(`/posts/downvote/${id}`);
        setDownvotes((prev) => prev + 1);
        if (userVote === "up") setUpvotes((prev) => prev - 1);
        setUserVote("down");
      }
    } catch (error) {
      console.error(`Error while ${type}voting:`, error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: post.title,
          text: post.contentSnippet,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      alert("Share not supported in this browser");
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newCommentPayload = {
      userName: user?.displayName || "Anonymous",
      comment: commentText.trim(),
    };

    try {
      const res = await axiosSecure.post(
        `/posts/${id}/comments`,
        newCommentPayload
      );
      if (res.data?.success) {
        setComments([res.data.comment, ...comments]);
        setCommentText("");
      }
    } catch (err) {
      console.error("Failed to submit comment:", err);
    }
  };

  if (loading) return <GlobalLoader></GlobalLoader>;
  if (!post)
    return <div className="text-center mt-10 text-red-500">Post not found</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-xl p-6 mt-8">
      {/* Author & Time */}
      <div className="flex items-center mb-4">
        <img
          src={post.author?.image}
          alt={post.author?.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="ml-3">
          <h4 className="text-lg font-semibold">{post.author?.name}</h4>
          <p className="text-sm text-gray-500">
            {new Date(post.createdAt).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Title & Content */}
      <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
      <p className="text-gray-700 mb-4">{post.contentSnippet}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags?.map((tag) => (
          <span
            key={tag}
            className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Voting + Share */}
      <div className="flex items-center gap-6 border-y py-4 mb-4">
        <button
          onClick={() => handleVote("up")}
          className={`flex items-center gap-2 text-xl transition ${
            userVote === "up" ? "text-blue-600" : "text-gray-600"
          }`}
        >
          <FaArrowUp />
          <span>{upvotes}</span>
        </button>
        <button
          onClick={() => handleVote("down")}
          className={`flex items-center gap-2 text-xl transition ${
            userVote === "down" ? "text-red-500" : "text-gray-600"
          }`}
        >
          <FaArrowDown />
          <span>{downvotes}</span>
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-2 text-xl text-gray-600 hover:text-gray-900 transition"
        >
          <FaShareAlt />
          <span>Share</span>
        </button>
      </div>

      {/* Comments */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FaCommentDots /> Comments ({comments.length})
        </h3>

        {user ? (
          <form onSubmit={handleCommentSubmit} className="mb-6">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows="3"
              placeholder="Write your comment..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
            />
            <button
              type="submit"
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Post Comment
            </button>
          </form>
        ) : (
          <div className="text-gray-600 mb-6">
            Please{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-blue-600 hover:underline font-medium"
            >
              login
            </button>{" "}
            to comment.
          </div>
        )}

        {comments.length === 0 && (
          <p className="text-gray-500">No comments yet.</p>
        )}
{comments.map((c) => (
  <div key={c._id} className="mb-4 p-3 bg-gray-50 rounded-lg">
    <div className="flex justify-between items-start">
      <div className="w-full">
        <div className="font-semibold">{c.userName || "Anonymous"}</div>

        {editingCommentId === c._id ? (
          <>
            <textarea
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              rows="2"
              className="w-full mt-2 p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
            />
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => handleEditComment(c._id)}
                className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setEditingCommentId(null);
                  setEditedText('');
                }}
                className="px-3 py-1 text-sm bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <div className="text-sm text-gray-600 mt-1">{c.comment}</div>
        )}

        <div className="text-xs text-gray-400 mt-1">
          {new Date(c.createdAt).toLocaleString()}
        </div>
      </div>

      {user?.displayName === c.userName && editingCommentId !== c._id && (
        <div className="flex flex-col items-end gap-1 ml-3">
          <button
            onClick={() => {
              setEditingCommentId(c._id);
              setEditedText(c.comment);
            }}
            className="text-blue-600 text-sm hover:underline"
          >
            Edit
          </button>
          <button
            onClick={() => handleDeleteComment(c._id)}
            className="text-red-500 text-sm hover:underline"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  </div>
))}


      </div>
    </div>
  );
};

export default PostDetails;
