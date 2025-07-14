import React, { useContext, useEffect, useState, useMemo } from "react";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import GlobalLoader from "../../Components/Loader/Loader";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Helmet } from "react-helmet";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A569BD",
  "#F1948A",
  "#45B39D",
];

const UserPosts = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search term for frontend filtering
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!user?.email) {
      // No error here, just clear posts and loading state
      setPosts([]);
      setError("");
      setLoading(false);
      return;
    }

    setLoading(true);
    axiosSecure
      .get(`/posts/user/${encodeURIComponent(user.email)}`)
      .then((res) => {
        setPosts(res.data || []); // Ensure it's an array even if undefined
        setError(""); // Clear any previous errors
      })
      .catch((err) => {
        setError(err.response?.data?.error || "Failed to fetch user posts.");
        setPosts([]); // Clear posts on error
      })
      .finally(() => setLoading(false));
  }, [user, axiosSecure]);

  // Filter posts based on search term (title, snippet, tags)
  const filteredPosts = useMemo(() => {
    if (!searchTerm.trim()) return posts;

    const lowerSearch = searchTerm.toLowerCase();

    return posts.filter((post) => {
      const inTitle = post.title.toLowerCase().includes(lowerSearch);
      const inContent = post.contentSnippet.toLowerCase().includes(lowerSearch);
      const inTags = (post.tags || []).some((tag) =>
        tag.toLowerCase().includes(lowerSearch)
      );
      return inTitle || inContent || inTags;
    });
  }, [searchTerm, posts]);

  // Prepare data for PieChart: count of posts per tag
  const tagCounts = useMemo(() => {
    const counts = {};
    posts.forEach((post) => {
      (post.tags || []).forEach((tag) => {
        counts[tag] = (counts[tag] || 0) + 1;
      });
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [posts]);

  if (loading) return <GlobalLoader />;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <Helmet>
        <title>Dashboard || Speakly</title>
      </Helmet>

      {/* Instructions - always show */}
      <section className="bg-base-300 p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-3 text-center">Your Posts Dashboard</h2>
        <p className="mb-2">
          Here you can view all the posts you've authored. Use the search box below to
          quickly filter your posts by title, content, or tags.
        </p>
        <p>
          The chart shows the distribution of your posts by tags, so you can see your
          most frequent topics at a glance.
        </p>
      </section>

      {/* Show error if fetch failed */}
      {error && (
        <p className="text-red-600 text-center mt-4 font-semibold">{error}</p>
      )}

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search posts by title, content, or tag..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-lg p-3 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Pie Chart */}
      {tagCounts.length > 0 && (
        <section className="max-w-md mx-auto mb-8">
          <h3 className="text-xl font-semibold mb-4 text-center">Posts by Tag</h3>
          <div style={{ width: "100%", height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={tagCounts}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {tagCounts.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} post(s)`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* Posts List */}
      <section className="space-y-6">
        {filteredPosts.length === 0 ? (
          <p className="text-center text-gray-600 font-semibold">
            {posts.length === 0
              ? "You have no posts yet. Start posting to see your dashboard activities here."
              : "No posts match your search."}
          </p>
        ) : (
          filteredPosts.map((post) => (
            <div
              key={post._id}
              className="border rounded p-4 shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p className="mb-2">{post.contentSnippet}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {(post.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Posted on: {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default UserPosts;
