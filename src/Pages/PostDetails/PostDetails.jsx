import React, { useEffect, useState, useContext, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaArrowUp,
  FaArrowDown,
  FaShareAlt,
  FaCommentDots,
  FaReply,
  FaEdit,
  FaArrowLeft,
} from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

import GlobalLoader from "../../Components/Loader/Loader";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { AuthContext } from "../../Context/AuthContext";

const PostDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [upvotes, setUpvotes] = useState(0);
  const [downvotes, setDownvotes] = useState(0);
  const [userVote, setUserVote] = useState(null);
  const [comments, setComments] = useState([]);

  const [commentText, setCommentText] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editedText, setEditedText] = useState("");

  // Reply inputs per comment id
  const [replyInputs, setReplyInputs] = useState({});

  // Show all replies toggle per comment id
  const [showAllReplies, setShowAllReplies] = useState({});

  // Normalize replies recursively to ensure replies array always exists
  const normalizeReplies = (commentsArray) =>
    commentsArray.map((c) => ({
      ...c,
      replies: c.replies ? normalizeReplies(c.replies) : [],
    }));

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    axiosSecure
      .get(`/posts/${id}`)
      .then((res) => {
        setPost(res.data);
        setUpvotes(res.data.upvotes || 0);
        setDownvotes(res.data.downvotes || 0);
        setComments(normalizeReplies(res.data.comments || []));
        setUserVote(res.data.userVote || null); // if backend sends user vote state
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id, axiosSecure]);

  // Voting handlers
  const handleVote = async (type) => {
    if (!user) return navigate("/login");

    try {
      if (type === "up") {
        await axiosSecure.patch(`/posts/upvote/${id}`);
        setUpvotes((prev) => prev + 1);
        if (userVote === "down") setDownvotes((prev) => prev - 1);
        setUserVote("up");
        toast.success("Upvoted!");
      } else {
        await axiosSecure.patch(`/posts/downvote/${id}`);
        setDownvotes((prev) => prev + 1);
        if (userVote === "up") setUpvotes((prev) => prev - 1);
        setUserVote("down");
        toast.success("Downvoted!");
      }
    } catch (error) {
      console.error(`Error while ${type}voting:`, error);
      toast.error(`Failed to ${type}vote. Please try again.`);
    }
  };

  // Share handler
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

  // Post top-level comment
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newCommentPayload = {
      userName: user?.displayName || "Anonymous",
      comment: commentText.trim(),
    };

    try {
      const res = await axiosSecure.post(`/posts/${id}/comments`, newCommentPayload);
      if (res.data?.success) {
        setComments((prev) => [res.data.comment, ...prev]);
        setCommentText("");
        toast.success("Comment sent!");
      }
    } catch (err) {
      console.error("Failed to submit comment:", err);
      toast.error("Failed to send comment. Please try again.");
    }
  };

  // Handle comment/reply edit
  const handleEditComment = async (commentId) => {
    if (!editedText.trim()) {
      toast.error("Comment cannot be empty.");
      return;
    }

    try {
      const res = await axiosSecure.patch(`/posts/${id}/comments/${commentId}`, {
        comment: editedText,
      });
      if (res.data?.modifiedCount === 1) {
        const updateComments = (commentsList) =>
          commentsList.map((c) => {
            if (c._id === commentId) return { ...c, comment: editedText };
            if (c.replies?.length) return { ...c, replies: updateComments(c.replies) };
            return c;
          });
        setComments((prev) => updateComments(prev));
        setEditingCommentId(null);
        setEditedText("");
        toast.success("Comment edited!");
      }
    } catch (err) {
      console.error("Failed to edit comment:", err);
      toast.error("Failed to edit comment. Please try again.");
    }
  };

  // Handle comment/reply delete with SweetAlert2
  const handleDeleteComment = async (commentId) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "Delete this comment?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      });

      if (!result.isConfirmed) return;

      const res = await axiosSecure.delete(`/posts/${id}/comments/${commentId}`);
      if (res.data?.modifiedCount === 1) {
        // Remove comment recursively
        const removeCommentById = (commentsList) =>
          commentsList
            .filter((c) => c._id !== commentId)
            .map((c) =>
              c.replies ? { ...c, replies: removeCommentById(c.replies) } : c
            );

        setComments((prev) => removeCommentById(prev));
        toast.success("Comment deleted!");
      }
    } catch (err) {
      console.error("Failed to delete comment:", err);
      toast.error("Failed to delete comment. Please try again.");
    }
  };

  // Handle reply input change for a specific comment/reply id
  const handleReplyInputChange = (id, text) => {
    setReplyInputs((prev) => ({ ...prev, [id]: text }));
  };

  // Submit reply to a comment/reply
  const handleReplySubmit = async (parentCommentId) => {
    const replyText = replyInputs[parentCommentId];
    if (!replyText?.trim()) {
      toast.error("Reply cannot be empty.");
      return;
    }

    const newReplyPayload = {
      userName: user?.displayName || "Anonymous",
      comment: replyText.trim(),
      parentId: parentCommentId,
    };

    try {
      const res = await axiosSecure.post(`/posts/${id}/comments`, newReplyPayload);
      if (res.data?.success) {
        // Add reply to the correct comment in state recursively
        const addReplyById = (commentsList) =>
          commentsList.map((c) => {
            if (c._id === parentCommentId) {
              const newReplies = c.replies ? [...c.replies, res.data.comment] : [res.data.comment];
              return { ...c, replies: newReplies };
            }
            if (c.replies?.length) return { ...c, replies: addReplyById(c.replies) };
            return c;
          });

        setComments((prev) => addReplyById(prev));

        // Hide reply textarea after submitting
        setReplyInputs((prev) => {
          const copy = { ...prev };
          delete copy[parentCommentId];
          return copy;
        });

        setShowAllReplies((prev) => ({ ...prev, [parentCommentId]: true })); // Show all after reply
        toast.success("Reply sent!");
      }
    } catch (err) {
      console.error("Failed to submit reply:", err);
      toast.error("Failed to send reply. Please try again.");
    }
  };

  // Toggle show all replies for a comment id
  const toggleShowReplies = (commentId) => {
    setShowAllReplies((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  // Refs for auto-focus in Comment component
  // We'll create refs inside Comment component for reply and edit inputs

  // Recursive component to render comments and their replies
const Comment = ({ comment, depth = 0 }) => {
  const isEditing = editingCommentId === comment._id;
  const isReply = depth > 0;

  const repliesToShow = showAllReplies[comment._id]
    ? comment.replies || []
    : (comment.replies || []).slice(0, 2);

 const replyInputRef = useRef(null);
const editInputRef = useRef(null);

useEffect(() => {
  if (replyInputRef.current) {
    const el = replyInputRef.current;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length); // cursor at end
  }
}, [replyInputs[comment._id]]);

useEffect(() => {
  if (isEditing && editInputRef.current) {
    const el = editInputRef.current;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }
}, [isEditing]);


    return (
      <div
        className={`mb-4 p-3 rounded-lg shadow-sm transition-all duration-200 ${
          isReply
            ? "bg-base-200 ml-6 border-l-4 border-blue-300"
            : "bg-base-100"
        }`}
      >
        <div className="flex justify-between items-start">
          <div className="w-full">
            {/* User Name */}
            <div
              className={`font-semibold ${
                isReply ? "text-sm text-blue-700" : "text-base"
              }`}
            >
              {comment.userName || "Anonymous"}
            </div>

            {/* Comment content or edit textarea */}
            {isEditing ? (
              <>
                <textarea
                  ref={editInputRef}
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  rows={2}
                  className="w-full mt-2 p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
                />
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => handleEditComment(comment._id)}
                    className="btn btn-success btn-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditingCommentId(null);
                      setEditedText("");
                    }}
                    className="btn btn-outline btn-sm"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <div className="text-sm mt-1 whitespace-pre-wrap">{comment.comment}</div>
            )}

            {/* Created Time */}
            <div className="text-xs mt-1 text-gray-500">
              {new Date(comment.createdAt).toLocaleString()}
            </div>

            {/* Reply button */}
            {user && !isEditing && (
              <button
                onClick={() =>
                  setReplyInputs((prev) => ({
                    ...prev,
                    [comment._id]: prev[comment._id] || "",
                  }))
                }
                className="btn btn-link btn-xs mt-1 flex items-center gap-1"
              >
                <FaReply /> Reply
              </button>
            )}

            {/* Reply textarea */}
            {user && replyInputs.hasOwnProperty(comment._id) && (
              <div className="mt-2">
                <textarea
                  ref={replyInputRef}
                  value={replyInputs[comment._id]}
                  onChange={(e) => handleReplyInputChange(comment._id, e.target.value)}
                  rows={2}
                  placeholder="Write a reply..."
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
                />
                <button
                  onClick={() => handleReplySubmit(comment._id)}
                  className="btn btn-primary btn-sm mt-1"
                >
                  Post Reply
                </button>
                <button
                  onClick={() =>
                    setReplyInputs((prev) => {
                      const copy = { ...prev };
                      delete copy[comment._id];
                      return copy;
                    })
                  }
                  className="btn btn-outline btn-sm mt-1 ml-2"
                >
                  Cancel
                </button>
              </div>
            )}

            {/* Replies */}
            {comment.replies?.length > 0 && (
              <div className="mt-4">
                {repliesToShow.map((reply) => (
                  <Comment key={reply._id} comment={reply} depth={depth + 1} />
                ))}

                {comment.replies?.length > 2 && !showAllReplies[comment._id] && (
                  <button
                    onClick={() => toggleShowReplies(comment._id)}
                    className="btn btn-link btn-xs mt-2"
                  >
                    Show all {comment.replies.length} replies
                  </button>
                )}

                {comment.replies?.length > 2 && showAllReplies[comment._id] && (
                  <button
                    onClick={() => toggleShowReplies(comment._id)}
                    className="btn btn-link btn-xs mt-2"
                  >
                    Hide replies
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Edit/Delete buttons */}
          {user?.displayName === comment.userName && !isEditing && (
            <div className="flex flex-col items-end gap-1 ml-3">
              <button
                onClick={() => {
                  setEditingCommentId(comment._id);
                  setEditedText(comment.comment);
                }}
                className="text-blue-600 text-sm hover:underline flex items-center gap-1"
              >
                <FaEdit /> Edit
              </button>
              <button
                onClick={() => handleDeleteComment(comment._id)}
                className="text-red-500 text-sm hover:underline flex items-center gap-1"
              >
                <MdDeleteForever /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  if (loading) return <GlobalLoader />;
  if (!post)
    return <div className="text-center mt-10 text-red-500">Post not found</div>;

  return (
    <div className="max-w-2xl mx-auto bg-base-300 shadow-md rounded-xl p-6 mt-8">
      <Helmet>
        <title>{post.title} || Speakly</title>
      </Helmet>

      {/* Toast container */}
      <Toaster position="top-center" />

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="btn btn-outline mb-4 flex items-center gap-2"
      >
        <FaArrowLeft /> Back
      </button>

      {/* Author & Time */}
      <div className="flex items-center mb-4">
        <img
          src={post.author?.image}
          alt={post.author?.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="ml-3">
          <h4 className="text-lg font-semibold">{post.author?.name}</h4>
          <p className="text-sm 500">
            {new Date(post.createdAt).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Title & Content */}
      <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
      <p className="700 mb-4 whitespace-pre-wrap">{post.contentSnippet}</p>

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
              rows={3}
              placeholder="Write your comment..."
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-300"
              required
            />
            <button
              type="submit"
              className="btn btn-primary mt-2"
              disabled={!commentText.trim()}
            >
              Post Comment
            </button>
          </form>
        ) : (
          <p className="text-sm text-gray-500 mb-6">
            Please log in to comment.
          </p>
        )}

        {/* Recursive comments list */}
        {comments.length > 0 ? (
          comments.map((comment) => (
            <Comment key={comment._id} comment={comment} depth={0} />
          ))
        ) : (
          <p className="text-gray-500">No comments yet. Be the first!</p>
        )}
      </div>
    </div>
  );
};

export default PostDetails;
