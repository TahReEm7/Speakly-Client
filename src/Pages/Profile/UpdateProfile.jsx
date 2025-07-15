import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import useImageUpload from "../../Hooks/uploadImageToImgbb";


const UpdateProfile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [dob, setDob] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");

  const { uploadImageToImgbb, uploading, error } = useImageUpload();

  useEffect(() => {
    if (!user?.email) return;
    axiosSecure
      .get(`/users/${user.email}`)
      .then((res) => {
        setDob(res.data.dob || "");
        setLocation(res.data.location || "");
        setBio(res.data.bio || "");
      })
      .catch(() => {
        toast.error("Failed to load profile info");
      });
  }, [user?.email, axiosSecure]);

  // New handler to upload file and set photoURL from ImgBB
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const uploadedUrl = await uploadImageToImgbb(file);
      setPhotoURL(uploadedUrl);
      toast.success("Image uploaded successfully!");
    } catch {
      toast.error("Image upload failed.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile(name, photoURL);

      const updateData = { dob, location, bio };
      const res = await axiosSecure.patch(`/users/${user.email}`, updateData);

      if (res.data.success) {
        toast.success("Profile updated successfully!");
        navigate("/dashboard/profile");
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile");
    }
  };

  const handleCancel = () => {
    navigate("/dashboard/profile");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 to-white px-4">
      <Helmet>
        <title>Update Profile || Speakly</title>
      </Helmet>

      <div className="w-full max-w-2xl bg-base-200/90 backdrop-blur-xl shadow-xl rounded-xl p-8 border border-blue-100">
        <h2 className="text-3xl font-bold text-blue-600 text-center mb-6">
          Update Profile
        </h2>

        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-blue-600 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:ring focus:ring-blue-200"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block text-blue-600 mb-1">Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}  // Use new handler
              className="w-full border border-gray-300 p-2 rounded focus:ring focus:ring-blue-200 bg-white"
              disabled={uploading}
            />

            {uploading && (
              <p className="text-blue-600 mt-1">Uploading image...</p>
            )}

            {error && (
              <p className="text-red-600 mt-1">{error}</p>
            )}

            {photoURL && !uploading && (
              <img
                src={photoURL}
                alt="Preview"
                className="mt-2 w-20 h-20 object-cover rounded-full border"
              />
            )}
          </div>

          <div>
            <label className="block text-blue-600 mb-1">Date of Birth</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="block text-blue-600 mb-1">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:ring focus:ring-blue-200"
              placeholder="Enter your location"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-blue-600 mb-1">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows="4"
              className="w-full border border-gray-300 p-2 rounded focus:ring focus:ring-blue-200"
              placeholder="Write something about yourself..."
            />
          </div>

          <div className="md:col-span-2 flex gap-4 mt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
      <Toaster position="top-right" />
    </div>
  );
};

export default UpdateProfile;
