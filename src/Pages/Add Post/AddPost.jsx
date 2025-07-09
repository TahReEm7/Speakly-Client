import React, { useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Select from "react-select";
import toast from "react-hot-toast";
import { AuthContext } from "../../Context/AuthContext";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useNavigate } from "react-router";

const tagsOptions = [
  { value: "react", label: "React" },
  { value: "javascript", label: "JavaScript" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "css", label: "CSS" },
];

const AddPost = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [selectedTags, setSelectedTags] = useState([]);
  const [canPost, setCanPost] = useState(false);

  // Check post limit
  useEffect(() => {
    if (user?.email) {
      axiosSecure.get(`/posts/user/${user.email}`).then((res) => {
        setCanPost(res.data.length < 5);
      });
    }
  }, [user?.email, axiosSecure]);

  const onSubmit = async (data) => {
    if (selectedTags.length === 0) {
      toast.error("Please select at least one tag.");
      return;
    }

    const postData = {
      title: data.title,
      contentSnippet: data.contentSnippet,
      tags: selectedTags.map((tag) => tag.value),
      author: {
        name: user.displayName,
        email: user.email,
        image: user.photoURL,
      },
      createdAt: new Date().toISOString(),
      upvotes: 0,
      downvotes: 0,
      comments: [],
    };

    try {
      const res = await axiosSecure.post("/posts", postData);
      if (res.data.success) {
        toast.success("Post created successfully!");
        reset();
        setSelectedTags([]);
        navigate("/dashboard/my-posts");
      } else {
        toast.error("Post creation failed");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  };

  const handleMembershipRedirect = () => {
    navigate("/membership");
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto p-8">
        {canPost ? (
          <>
            <h2 className="text-3xl font-bold text-blue-700 mb-6">
              Add New Post
            </h2>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 bg-base-200 p-6 rounded-xl shadow-lg border border-blue-100"
            >
              {/* Author Details */}
              <div className="flex items-center gap-4">
                <img
                  src={user?.photoURL}
                  alt="Author"
                  className="w-16 h-16 rounded-full border-2 border-blue-400"
                />
                <div>
                  <p className="text-lg font-semibold ">
                    {user?.displayName}
                  </p>
                  <p className="text-sm ">{user?.email}</p>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block font-semibold  mb-1">
                  Post Title
                </label>
                <input
                  type="text"
                  {...register("title", { required: "Title is required" })}
                  className="w-full p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block font-semibold  mb-1">
                  Post Description
                </label>
                <textarea
                  rows="4"
                  {...register("contentSnippet", {
                    required: "Description is required",
                    maxLength: {
                      value: 300,
                      message: "Maximum 300 characters",
                    },
                  })}
                  className="w-full p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                ></textarea>
                {errors.contentSnippet && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.contentSnippet.message}
                  </p>
                )}
              </div>

              {/* Tags */}
              <div>
                <label className="block font-semibold  mb-1">
                  Tags
                </label>
                <Select
                  options={tagsOptions}
                  isMulti
                  value={selectedTags}
                  onChange={setSelectedTags}
                  placeholder="Select tags..."
                  classNamePrefix="react-select"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
              >
                Submit Post
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-10">
            <h2 className="text-2xl font-semibold  mb-4">
              Post Limit Reached
            </h2>
            <p className=" mb-6 max-w-md mx-auto">
              Normal users can only add up to <strong>5 posts</strong>. Upgrade
              to a member to unlock unlimited posting.
            </p>
            <button
              onClick={handleMembershipRedirect}
              className="inline-block px-6 py-3 bg-yellow-500 text-white font-medium rounded-lg hover:bg-yellow-600 transition"
            >
              Become a Member
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddPost;
