import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import toast from "react-hot-toast";

const ManageActivities = () => {
  const axiosSecure = useAxiosSecure();
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axiosSecure.get("/admin/reports").then((res) => setReports(res.data));
  }, [axiosSecure]);

  const handleDelete = async (postId, commentId) => {
    try {
      const res = await axiosSecure.patch("/admin/remove-comment", {
        postId,
        commentId,
      });
      if (res.data.modifiedCount > 0) {
        toast.success("Comment removed");
        setReports((prev) =>
          prev.filter((r) => r._id !== commentId)
        );
      }
    } catch (err) {
      toast.error("Failed to remove comment");
    }
  };

  const handleDismiss = (commentId) => {
    setReports((prev) => prev.filter((r) => r._id !== commentId));
    toast.success("Report dismissed");
    // Optional: make PATCH request to remove `reported: true` from comment
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Manage Reported Comments
      </h2>

      {reports.length === 0 ? (
        <p className="text-center text-gray-500 italic">
          No reported comments to review.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full table-auto text-sm">
            <thead className="bg-blue-100 text-blue-700">
              <tr>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Comment</th>
                <th className="p-3 text-left">Feedback</th>
                <th className="p-3 text-left">Post</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="p-3">{r.userName}</td>
                  <td className="p-3">{r.comment}</td>
                  <td className="p-3">{r.feedback}</td>
                  <td className="p-3">{r.postTitle}</td>
                  <td className="p-3 text-center space-x-2">
                    <button
                      onClick={() => handleDelete(r.postId, r._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Remove
                    </button>
                    <button
                      onClick={() => handleDismiss(r._id)}
                      className="bg-gray-300 text-gray-800 px-3 py-1 rounded hover:bg-gray-400"
                    >
                      Dismiss
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageActivities;
