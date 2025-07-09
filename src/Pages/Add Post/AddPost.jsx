import React, { useContext, useState } from "react";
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

  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [selectedTags, setSelectedTags] = useState([]);

  const onSubmit = async (data) => {
    if (selectedTags.length === 0) {
      toast.error("Please select at least one tag.");
      return;
    }

    const postData = {
      title: data.title,
      contentSnippet: data.contentSnippet,
      tags: selectedTags.map(tag => tag.value),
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
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-lg my-8">
      <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">Create New Post</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block font-semibold mb-1">Post Title</label>
          <input
            type="text"
            {...register("title", { required: "Title is required" })}
            className="input input-bordered w-full"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-1">Post Description</label>
          <textarea
            rows="4"
            {...register("contentSnippet", {
              required: "Description is required",
              maxLength: { value: 300, message: "Max 300 characters" },
            })}
            className="textarea textarea-bordered w-full"
          ></textarea>
          {errors.contentSnippet && (
            <p className="text-red-500 text-sm mt-1">{errors.contentSnippet.message}</p>
          )}
        </div>

        {/* Tags */}
        <div>
          <label className="block font-semibold mb-1">Tags</label>
          <Select
            options={tagsOptions}
            isMulti
            value={selectedTags}
            onChange={setSelectedTags}
            placeholder="Select tags..."
            classNamePrefix="react-select"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Post
        </button>
      </form>
    </div>
  );
};

export default AddPost;
