import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import GlobalLoader from "../../Components/Loader/Loader";
import Swal from "sweetalert2";

const POSTS_PER_PAGE = 10;

const MyPost = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [myPosts, setMyPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!user?.email) return;

    setLoading(true);
    axiosSecure
      .get(`/posts/user/${user.email}`)
      .then((res) => {
        setMyPosts(res.data);
        setLoading(false);
        setCurrentPage(1); // reset page when data changes
      })
      .catch((err) => {
        setLoading(false);
      });
  }, [user?.email, axiosSecure]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won’t be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/posts/${id}`);
        if (res.data.deletedCount === 1) {
          Swal.fire("Deleted!", "Your post has been deleted.", "success");
          setMyPosts((prev) => prev.filter((post) => post._id !== id));
        } else {
          Swal.fire("Error", "Failed to delete post.", "error");
        }
      } catch (err) {
        Swal.fire("Error", "Error deleting post.", "error");
      }
    }
  };

  // Pagination calculations
  const totalPages = Math.ceil(myPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = myPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  if (loading) return <GlobalLoader />;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">My Posts</h2>

      {myPosts.length === 0 ? (
        <p className="text-center 600">You haven’t posted anything yet.</p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-md">
            <table className="min-w-full table-auto border border-gray-200 shadow">
              <thead className="bg-blue-100 text-blue-700">
                <tr>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-center">Comments</th>
                  <th className="p-3 text-center">Upvotes</th>
                  <th className="p-3 text-center">Downvotes</th>
                  <th className="p-3 text-center">Created</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {currentPosts.map((post) => (
                  <tr key={post._id} className="hover:bg-gray-50">
                    <td className="p-3">{post.title}</td>
                    <td className="p-3 text-center">{post.comments.length}</td>
                    <td className="p-3 text-center">{post.upvotes}</td>
                    <td className="p-3 text-center">{post.downvotes}</td>
                    <td className="p-3 text-center text-sm 500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-3 text-center flex justify-center gap-2">
                      <Link
                        to={`/dashboard/comment/${post._id}`}
                        className="text-green-600 hover:underline text-sm"
                      >
                        Comments
                      </Link>
                      <button
                        onClick={() => handleDelete(post._id)}
                        className="text-red-600 hover:underline text-sm"
                      >
                        Delete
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

export default MyPost;
