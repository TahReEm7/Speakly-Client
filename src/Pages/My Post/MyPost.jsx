import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import GlobalLoader from "../../Components/Loader/Loader";
import Swal from "sweetalert2";

const MyPost = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [myPosts, setMyPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;

    axiosSecure
      .get(`/posts/user/${user.email}`)
      .then((res) => {
        setMyPosts(res.data);
        setLoading(false);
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
        setMyPosts(myPosts.filter((post) => post._id !== id));
      } else {
        Swal.fire("Error", "Failed to delete post.", "error");
      }
    } catch (err) {
      Swal.fire("Error", "Error deleting post.", "error");
    }
  }
};

  if (loading) return <GlobalLoader></GlobalLoader>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
        My Posts
      </h2>

      {myPosts.length === 0 ? (
        <p className="text-center text-gray-600">
          You haven’t posted anything yet.
        </p>
      ) : (
        <div className="overflow-x-auto  rounded-md">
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
              {myPosts.map((post) => (
                <tr key={post._id} className="hover:bg-gray-50">
                  <td className="p-3">{post.title}</td>
                  <td className="p-3 text-center">
                    {post.comments.length}
                  </td>
                  <td className="p-3 text-center">{post.upvotes}</td>
                  <td className="p-3 text-center">{post.downvotes}</td>
                  <td className="p-3 text-center text-sm text-gray-500">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-center flex justify-center gap-2">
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

export default MyPost;
