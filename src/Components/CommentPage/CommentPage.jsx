import React, { useState } from "react";
import { useParams } from "react-router";
import { Dialog } from "@headlessui/react";
import toast from "react-hot-toast";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const feedbackOptions = [
  "Inappropriate language",
  "Spam or irrelevant",
  "Harassment or abuse",
];

const CommentPage = () => {
  const { postId } = useParams();
  const axiosSecure = useAxiosSecure();

  const [modalContent, setModalContent] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reportStates, setReportStates] = useState({});

  // Fetch comments with query
  const {
    data,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/${postId}/comments`);
      // Use optional chaining and default empty array fallback
      return res.data?.comments || [];
    },
  });

  // Defensive fallback to an array
  const comments = Array.isArray(data) ? data : [];

  const handleFeedbackChange = (commentId, value) => {
    setReportStates((prev) => ({
      ...prev,
      [commentId]: { feedback: value, reported: false },
    }));
  };

  const handleReport = async (commentId) => {
    const feedback = reportStates[commentId]?.feedback;
    try {
      const res = await axiosSecure.patch(`/comments/report/${commentId}`, {
        feedback,
      });
      if (res.data.modifiedCount > 0) {
        toast.success("Comment reported.");
        setReportStates((prev) => ({
          ...prev,
          [commentId]: { ...prev[commentId], reported: true },
        }));
        refetch();
      }
    } catch (err) {
      toast.error("Failed to report.");
    }
  };

  const openModal = (text) => {
    setModalContent(text);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner text-blue-500 text-2xl"></span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
        Comments on this Post
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow border border-blue-100">
          <thead className="bg-blue-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left">User</th>
              <th className="py-3 px-4 text-left">Comment</th>
              <th className="py-3 px-4 text-left">Feedback</th>
              <th className="py-3 px-4 text-left">Report</th>
            </tr>
          </thead>
          <tbody>
            {comments.length > 0 ? (
              comments.map((comment) => {
                const isLong = comment?.comment?.length > 20;
                const displayText = isLong
                  ? comment.comment.slice(0, 20) + "..."
                  : comment.comment;

                const state = reportStates[comment._id] || {};
                const feedbackSelected = !!state.feedback;
                const alreadyReported = !!state.reported || comment.reported;

                return (
                  <tr
                    key={comment._id}
                    className="border-t hover:bg-blue-50 transition"
                  >
                    <td className="py-3 px-4">{comment.userName || "Unknown"}</td>
                    <td className="py-3 px-4">
                      {displayText}{" "}
                      {isLong && (
                        <button
                          onClick={() => openModal(comment.comment)}
                          className="text-blue-500 underline text-sm"
                        >
                          Read More
                        </button>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        onChange={(e) =>
                          handleFeedbackChange(comment._id, e.target.value)
                        }
                        value={state.feedback || ""}
                        className="border p-2 rounded-md"
                      >
                        <option value="">Select feedback</option>
                        {feedbackOptions.map((f, i) => (
                          <option key={i} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        className={`px-4 py-2 rounded ${
                          alreadyReported
                            ? "bg-gray-300 cursor-not-allowed"
                            : feedbackSelected
                            ? "bg-red-500 text-white hover:bg-red-600"
                            : "bg-gray-200 cursor-not-allowed"
                        }`}
                        onClick={() => handleReport(comment._id)}
                        disabled={!feedbackSelected || alreadyReported}
                      >
                        {alreadyReported ? "Reported" : "Report"}
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500 italic"
                >
                  No comments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Dialog
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      >
        <Dialog.Panel className="bg-white max-w-md w-full p-6 rounded-lg shadow-xl">
          <Dialog.Title className="text-lg font-bold text-gray-700 mb-4">
            Full Comment
          </Dialog.Title>
          <p className="text-gray-600">{modalContent}</p>
          <div className="text-right mt-6">
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </Dialog.Panel>
      </Dialog>
    </div>
  );
};

export default CommentPage;
