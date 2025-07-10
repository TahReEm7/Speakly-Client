import React, { useContext, useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";

const MakeAnnouncement = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const announcement = {
      authorName: user?.displayName || "Admin",
      authorImage: user?.photoURL || "https://i.ibb.co/0j1Z3sJ/default-user.png",
      title: formData.title,
      description: formData.description,
    };

    try {
      const res = await axiosSecure.post("/announcements", announcement);
      if (res.data.insertedId) {
        toast.success("Announcement posted!");
        setFormData({ title: "", description: "" });
      }
    } catch (err) {
      toast.error("Failed to post announcement");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-6 text-blue-700 text-center">
        Make an Announcement
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Author Info (auto-filled) */}
        <div className="flex items-center gap-4">
          <img
            src={user?.photoURL || "https://i.ibb.co/0j1Z3sJ/default-user.png"}
            alt="Author"
            className="w-14 h-14 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-700">{user?.displayName}</p>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-gray-600 mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
            placeholder="Enter announcement title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-gray-600 mb-1">Description</label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
            placeholder="Write your announcement here..."
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Post Announcement
        </button>
      </form>
    </div>
  );
};

export default MakeAnnouncement;
