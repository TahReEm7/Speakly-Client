import React, { useContext, useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import toast from "react-hot-toast";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { Helmet } from "react-helmet";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

const AdminProfile = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [stats, setStats] = useState({ posts: 0, comments: 0, users: 0 });
  const [tag, setTag] = useState("");
  const [tags, setTags] = useState([]);

  // Fetch stats
  useEffect(() => {
    axiosSecure.get("/admin/stats").then((res) => setStats(res.data));
  }, [axiosSecure]);

  // Fetch tags
  const fetchTags = () => {
    axiosSecure.get("/tags").then((res) => {
      setTags(res.data || []);
    });
  };

  useEffect(() => {
    fetchTags();
  }, [axiosSecure]);

  const handleAddTag = async (e) => {
    e.preventDefault();
    if (!tag.trim()) return;

    try {
      // Assuming backend expects { name: "tagName" }
      const res = await axiosSecure.post("/tags", { name: tag.trim() });
      if (res.data.insertedId || res.status === 200) { // Adjust condition based on your API response
        toast.success("Tag added");
        setTag("");
        fetchTags();
      } else {
        toast.error("Failed to add tag");
      }
    } catch (err) {
      toast.error("Failed to add tag");
    }
  };

  const chartData = [
    { name: "Posts", value: stats.posts },
    { name: "Comments", value: stats.comments },
    { name: "Users", value: stats.users },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
          <Helmet>
        Admin Profile|| Speakly
      </Helmet>
      <h2 className="text-3xl font-bold text-blue-700 text-center">Admin Profile</h2>

      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
        {/* Profile Info */}
        <div className="bg-base-200 p-6 shadow rounded w-full md:w-1/3 text-center">
          <img
            src={user?.photoURL || "https://i.ibb.co/0j1Z3sJ/default-user.png"}
            alt="Admin"
            className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-xl font-semibold 700">{user?.displayName}</h3>
          <p className="text-sm 500">{user?.email}</p>
          <div className="mt-4 space-y-2 text-sm 700">
            <p>Total Posts: {stats.posts}</p>
            <p>Total Comments: {stats.comments}</p>
            <p>Total Users: {stats.users}</p>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="w-full md:w-2/3 bg-base-200 p-6 rounded shadow">
          <h4 className="text-lg font-semibold 700 mb-4">Site Overview</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tag Adding Form */}
      <div className="bg-base-200 p-6 shadow rounded">
        <h4 className="text-lg font-semibold 700 mb-4">Add New Tag</h4>
        <form onSubmit={handleAddTag} className="flex gap-4 items-center">
          <input
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="Enter new tag"
            className="p-2 border rounded w-full max-w-xs"
          />
          <button
            type="submit"
            disabled={!tag.trim()}
            className={`px-4 py-2 rounded ${
              tag.trim()
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Add Tag
          </button>
        </form>

        {/* Tag List */}
        <div className="mt-4">
          <h5 className="font-semibold 600 mb-2">Current Tags:</h5>
          {tags.length === 0 ? (
            <p className="400">No tags available</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {tags.map((tagString, idx) => (
                <span
                  key={idx}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                  {tagString}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
