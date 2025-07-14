import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

const REPORTS_PER_PAGE = 10;

const ManageActivities = () => {
  const axiosSecure = useAxiosSecure();
  const [reports, setReports] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    axiosSecure.get("/admin/reports").then((res) => setReports(res.data));
  }, [axiosSecure]);

  const handleDelete = async (postId, commentId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to remove this comment?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, remove it!",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await axiosSecure.patch("/admin/remove-comment", {
        postId,
        commentId,
      });
      if (res.data.modifiedCount > 0) {
        toast.success("Comment removed");
        setReports((prev) => prev.filter((r) => r._id !== commentId));
      }
    } catch (err) {
      toast.error("Failed to remove comment");
    }
  };

  const handleDismiss = async (commentId) => {
    const result = await Swal.fire({
      title: "Dismiss Report?",
      text: "Are you sure you want to dismiss this report? This action cannot be undone.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#aaa",
      confirmButtonText: "Yes, dismiss",
    });

    if (!result.isConfirmed) return;

    setReports((prev) => prev.filter((r) => r._id !== commentId));
    toast.success("Report dismissed");

    // Optional: Add API call here to update report status on backend
  };

  // Pagination calculations
  const totalPages = Math.ceil(reports.length / REPORTS_PER_PAGE);
  const startIndex = (currentPage - 1) * REPORTS_PER_PAGE;
  const currentReports = reports.slice(startIndex, startIndex + REPORTS_PER_PAGE);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Manage Reported Comments
      </h2>

      {reports.length === 0 ? (
        <p className="text-center italic text-gray-500">
          No reported comments to review.
        </p>
      ) : (
        <>
          <div className="overflow-x-auto bg-base-200 rounded shadow">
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
                {currentReports.map((r) => (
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
                        className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                      >
                        Dismiss
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-4 flex justify-center items-center gap-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded bg-blue-100 text-blue-600 disabled:opacity-50"
              >
                Prev
              </button>

              {[...Array(totalPages)].map((_, idx) => {
                const page = idx + 1;
                return (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`px-3 py-1 rounded ${
                      page === currentPage
                        ? "bg-blue-600 text-white"
                        : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded bg-blue-100 text-blue-600 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ManageActivities;
