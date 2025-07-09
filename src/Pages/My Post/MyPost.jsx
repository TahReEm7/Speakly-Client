import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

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
        toast.error("No posts found or failed to fetch.");
        setLoading(false);
      });
  }, [user?.email, axiosSecure]);

  const handleDelete = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this post?"
    );
    if (!confirm) return;

    try {
      const res = await axiosSecure.delete(`/posts/${id}`);
      if (res.data.deletedCount === 1) {
        toast.success("Post deleted");
        setMyPosts(myPosts.filter((post) => post._id !== id));
      } else {
        toast.error("Failed to delete post");
      }
    } catch (err) {
      toast.error("Error deleting post");
    }
  };

  if (loading) return <div className="text-center py-10">Loading posts...</div>;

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
        <div className="overflow-x-auto">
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
                        to={`/posts/${post._id}`}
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
