import React, { useContext, useEffect, useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import useUserRoleByEmail from "../../Hooks/useUserRoleByEmail";
import { useForm } from "react-hook-form";
import {
  FaTrash,
  FaEdit,
  FaSave,
  FaTimes,
  FaUserCircle,
} from "react-icons/fa";
import Swal from "sweetalert2";

const MakeAnnouncement = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const { role, loading: roleLoading } = useUserRoleByEmail();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [announcements, setAnnouncements] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", description: "" });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await axiosSecure.get("/announcements");
      setAnnouncements(res.data);
    } catch {
      toast.error("Failed to fetch announcements");
    }
  };

  const onSubmit = async (data) => {
    const announcement = {
      authorName: user?.displayName || "Admin",
      authorImage:
        user?.photoURL || "https://i.ibb.co/0j1Z3sJ/default-user.png",
      title: data.title,
      description: data.description,
    };

    try {
      const res = await axiosSecure.post("/announcements", announcement);
      if (res.data.insertedId) {
        toast.success("Announcement posted!");
        reset();
        fetchAnnouncements();
      }
    } catch {
      toast.error("Failed to post announcement");
    }
  };

  const startEditing = (ann) => {
    setEditingId(ann._id);
    setEditData({ title: ann.title, description: ann.description });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditData({ title: "", description: "" });
  };

  const saveEdit = async (id) => {
    try {
      await axiosSecure.patch(`/announcements/${id}`, editData);
      toast.success("Announcement updated");
      cancelEditing();
      fetchAnnouncements();
    } catch {
      toast.error("Failed to update announcement");
    }
  };

const deleteAnnouncement = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  });

  if (result.isConfirmed) {
    try {
      await axiosSecure.delete(`/announcements/${id}`);
      toast.success("Announcement deleted");
      fetchAnnouncements();
    } catch (err) {
      toast.error("Failed to delete announcement");
    }
  }
};

  const handleEditChange = (e) => {
    setEditData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
        Make an Announcement
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 shadow rounded space-y-4 mb-10"
      >
        <div className="flex items-center gap-4">
          <img
            src={
              user?.photoURL || "https://i.ibb.co/0j1Z3sJ/default-user.png"
            }
            alt="User"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold">{user?.displayName}</p>
            <p className="text-sm text-gray-600">{user?.email}</p>
          </div>
        </div>

        <div>
          <input
            {...register("title", { required: "Title is required" })}
            placeholder="Announcement title"
            className="w-full p-3 border rounded focus:outline-blue-400"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        <div>
          <textarea
            rows="4"
            {...register("description", { required: "Description is required" })}
            placeholder="Write announcement..."
            className="w-full p-3 border rounded focus:outline-blue-400"
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Post
        </button>
      </form>

      {/* Announcements List */}
      <div>
        <h3 className="text-xl font-semibold mb-4">All Announcements</h3>

        {announcements.length === 0 ? (
          <p className="text-center text-gray-500">No announcements yet.</p>
        ) : (
          <ul className="space-y-6">
            {announcements.map((ann) => (
              <li
                key={ann._id}
                className="p-5 bg-white shadow rounded flex flex-col sm:flex-row gap-4 justify-between"
              >
                <div className="flex gap-4 flex-1">
                  <img
                    src={ann.authorImage}
                    alt={ann.authorName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{ann.authorName}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(ann.createdAt).toLocaleString()}
                    </p>

                    {editingId === ann._id ? (
                      <div className="space-y-2 mt-2">
                        <input
                          type="text"
                          name="title"
                          value={editData.title}
                          onChange={handleEditChange}
                          className="w-full p-2 border rounded"
                        />
                        <textarea
                          name="description"
                          value={editData.description}
                          onChange={handleEditChange}
                          rows="3"
                          className="w-full p-2 border rounded"
                        />
                      </div>
                    ) : (
                      <div className="mt-2">
                        <h4 className="font-bold text-gray-800">{ann.title}</h4>
                        <p className="text-gray-700">{ann.description}</p>
                      </div>
                    )}
                  </div>
                </div>

                {!roleLoading && role === "admin" && (
                  <div className="flex gap-2 items-start sm:items-center mt-2 sm:mt-0">
                    {editingId === ann._id ? (
                      <>
                        <button
                          onClick={() => saveEdit(ann._id)}
                          className="bg-green-600 p-2 rounded text-white hover:bg-green-700"
                        >
                          <FaSave />
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="bg-gray-400 p-2 rounded text-white hover:bg-gray-500"
                        >
                          <FaTimes />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEditing(ann)}
                          className="bg-yellow-400 p-2 rounded hover:bg-yellow-500"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => deleteAnnouncement(ann._id)}
                          className="bg-red-600 p-2 rounded text-white hover:bg-red-700"
                        >
                          <FaTrash />
                        </button>
                      </>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MakeAnnouncement;
