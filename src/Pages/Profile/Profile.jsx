import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Helmet } from "react-helmet";
import {
  FaUserEdit,
  FaCrown,
  FaMapMarkerAlt,
  FaBirthdayCake,
} from "react-icons/fa";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { ClipLoader } from "react-spinners";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const calculateAge = (dobString) => {
  const dob = new Date(dobString);
  const diffMs = Date.now() - dob.getTime();
  const ageDate = new Date(diffMs);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
};

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleUpdate = () => {
    navigate("/dashboard/profile-update");
  };

  // Fetch user profile data
  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/users/${user.email}`)
        .then((res) => {
          setProfileData(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch user data:", err);
          setLoading(false);
        });
    }
  }, [axiosSecure, user?.email]);

  // Fetch user's posts using TanStack Query
  const {
    data: recentPosts = [],
    isLoading: postsLoading,
  } = useQuery({
    queryKey: ["userPosts", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/user/${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  if (loading || !profileData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <ClipLoader size={50} color="#3b82f6" />
      </div>
    );
  }

  const { location, dob, bio, badge = "bronze" } = profileData;
  const age = calculateAge(dob);
  const isGoldMember = badge?.toLowerCase() === "gold";

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-100">
      <Helmet>
        <title>Profile || Speakly</title>
      </Helmet>

      <div className="bg-base-300 backdrop-blur-xl rounded-2xl shadow-xl p-8 w-full max-w-3xl mx-4 border border-blue-200">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <img
            src={user?.photoURL}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-blue-400"
          />
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-blue-700 flex items-center gap-2">
              {user?.displayName}
              {isGoldMember ? (
                <span className="bg-yellow-100 text-yellow-600 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <FaCrown /> Gold Member
                </span>
              ) : (
                <span className="bg-amber-100 text-amber-600 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <MdOutlineVerifiedUser /> {badge}
                </span>
              )}
            </h2>

            <p className="mt-1">
              <strong className="text-blue-500">Email:</strong> {user?.email}
            </p>

            <p className="text-sm mt-1 flex items-center gap-1">
              <FaMapMarkerAlt className="text-blue-500" />
              {location || "Not Provided"}
            </p>

            <p className="text-sm mt-1 flex items-center gap-1">
              <FaBirthdayCake className="text-pink-500" />
              <span>
                {dob || "N/A"} — {dob ? `${age} years old` : "Age Unknown"}
              </span>
            </p>

            <p className="text-gray-600 text-sm mt-1">
              <strong className="text-blue-500">Member Since:</strong>{" "}
              {user?.metadata?.creationTime}
            </p>

            <p className="text-gray-600 text-sm mt-1">
              <strong className="text-blue-500">Last Active:</strong>{" "}
              {user?.metadata?.lastSignInTime}
            </p>

            <button
              onClick={handleUpdate}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
            >
              <FaUserEdit /> Update Profile
            </button>
          </div>
        </div>

        {/* Bio Section */}
        {bio && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-2">Bio</h3>
            <p className="text-justify leading-relaxed border-l-4 border-blue-500 pl-4 italic">
              {bio}
            </p>
          </div>
        )}

        {/* Recent Posts Section */}
        {!postsLoading && recentPosts?.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-4">Your Recent Posts</h3>
            <div className="space-y-4">
              {recentPosts
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 3)
                .map((post) => (
                  <div
                    key={post._id}
                    className="p-4 bg-base-200 border-blue-200 rounded-lg shadow"
                  >
                    <h4 className="text-lg font-bold text-blue-800">
                      {post.title}
                    </h4>
                    <p className="text-sm mt-1">
                      Tags: {post.tags?.join(", ") || "None"}
                    </p>
                    <p className="text-xs mt-1">
                      Posted on:{" "}
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
