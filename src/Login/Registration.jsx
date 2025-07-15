import React, { useState, useContext } from "react";
import { BsEyeFill, BsEyeSlash } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet";
import { AuthContext } from "../Context/AuthContext";
import { saveUserToDb } from "../Components/saveUserToDb/saveUserToDb";
import { useForm } from "react-hook-form";
import useImageUpload from "../Hooks/uploadImageToImgbb";


const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Signup = () => {
  const { createUser, googleSignIn } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const [active, setActive] = useState(false);
  const { uploadImageToImgbb, uploading, error } = useImageUpload();

  const {
    register,
    handleSubmit,
    watch,
    setError,
    getValues,
    setValue,
    formState: { errors },
  } = useForm();

  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  // Upload image on file input change
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const url = await uploadImageToImgbb(file);
      setValue("photoURL", url);
      toast.success("Image uploaded successfully!");
    } catch {
      toast.error("Image upload failed.");
    }
  };

  const onSubmit = async (data) => {
    const { name, photoURL, email, password, checkbox } = data;

    if (!checkbox) {
      toast.error("You must agree to the Terms and Privacy Policy.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("email", { type: "manual", message: "Invalid email format." });
      return;
    }

    if (password !== confirmPassword) {
      setError("confirmPassword", {
        type: "manual",
        message: "Passwords do not match.",
      });
      return;
    }

    try {
      const res = await createUser(email, password);
      // Here photoURL is the ImgBB URL after upload
      await updateProfile(res.user, { displayName: name, photoURL });
      await saveUserToDb(res.user);
      toast.success("Registration successful!");
      navigate("/login");
    } catch (error) {
      toast.error("Registration failed: " + error.message);
    }
  };

  const handleGoogleLogIn = () => {
    googleSignIn()
      .then(async (result) => {
        await saveUserToDb(result.user);
        toast.success("Signed in with Google!");
        navigate(from, { replace: true });
      })
      .catch(() => toast.error("Google sign-in failed."));
  };

  const passwordRules = {
    length: password?.length >= 6,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
  };

  return (
    <main className="w-full min-h-screen bg-gradient-to-br from-green-400 to-green-200 flex items-center justify-center p-6">
      <Helmet>
        <title>Registration || Speakly</title>
      </Helmet>

      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full sm:w-[800px] bg-base-200 rounded-xl sm:py-8 sm:px-10 p-6 shadow-xl flex flex-col gap-6"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
      >
        <motion.h3
          className="text-[2rem] font-bold text-center text-green-700"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          Create Your Account
        </motion.h3>

        {/* Name & Photo Upload */}
        <motion.div className="flex flex-col sm:flex-row gap-4" variants={fadeIn}>
          <div className="w-full">
            <input
              type="text"
              placeholder="Full Name"
              {...register("name", { required: "Name is required" })}
              className="input input-bordered w-full"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div className="w-full">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="file-input file-input-bordered w-full"
              disabled={uploading}
            />
            {uploading && <p className="text-blue-600 mt-1">Uploading image...</p>}
            {error && <p className="text-red-600 mt-1">{error}</p>}
            {getValues("photoURL") && (
              <img
                src={getValues("photoURL")}
                alt="Preview"
                className="mt-2 w-20 h-20 object-cover rounded-full border"
              />
            )}
          </div>
        </motion.div>

        {/* Email */}
        <motion.input
          type="email"
          placeholder="Email"
          {...register("email", { required: "Email is required" })}
          className="input input-bordered w-full"
          variants={fadeIn}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        {/* Password & Confirm */}
        <motion.div className="flex flex-col sm:flex-row gap-4 w-full" variants={fadeIn}>
          <div className="relative w-full">
            <input
              type={active ? "text" : "password"}
              placeholder="Password"
              {...register("password", { required: "Password is required" })}
              className="input input-bordered w-full"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
            {active ? (
              <BsEyeSlash
                className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer"
                onClick={() => setActive(false)}
              />
            ) : (
              <BsEyeFill
                className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer"
                onClick={() => setActive(true)}
              />
            )}
          </div>

          <div className="relative w-full">
            <input
              type={active ? "text" : "password"}
              placeholder="Confirm Password"
              {...register("confirmPassword", {
                required: "Confirm your password",
              })}
              className="input input-bordered w-full"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </motion.div>

        {/* Password Rules */}
        <motion.div className="text-sm space-y-1" variants={fadeIn}>
          <p className={passwordRules.length ? "text-green-600" : ""}>
            {passwordRules.length ? "✓" : "○"} At least 6 characters
          </p>
          <p className={passwordRules.uppercase ? "text-green-600" : ""}>
            {passwordRules.uppercase ? "✓" : "○"} Contains uppercase letter
          </p>
          <p className={passwordRules.lowercase ? "text-green-600" : ""}>
            {passwordRules.lowercase ? "✓" : "○"} Contains lowercase letter
          </p>
        </motion.div>

        {/* Terms */}
        <motion.label
          htmlFor="checkbox"
          className="cursor-pointer flex gap-2 items-start"
          variants={fadeIn}
        >
          <input type="checkbox" {...register("checkbox")} className="mt-1" />
          <span>
            I agree to the{" "}
            <a href="/" className="text-green-600 underline">
              Terms of Use
            </a>{" "}
            and{" "}
            <a href="/" className="text-green-600 underline">
              Privacy Policy
            </a>
          </span>
        </motion.label>

        {/* Submit */}
        <motion.button
          type="submit"
          className="btn btn-outline btn-success w-full"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={uploading}
        >
          Register
        </motion.button>

        {/* Login Link */}
        <motion.div className="flex items-center justify-center gap-2" variants={fadeIn}>
          Already have an account?
          <Link to="/login" className="text-green-600 underline">
            Login
          </Link>
        </motion.div>

        {/* Divider */}
        <motion.div className="flex items-center justify-center gap-3" variants={fadeIn}>
          <hr className="w-[40%] border-gray-400" />
          <span>or</span>
          <hr className="w-[40%] border-gray-400" />
        </motion.div>

        {/* Google Login */}
        <motion.button
          onClick={handleGoogleLogIn}
          type="button"
          className="btn btn-block btn-outline btn-success"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <FcGoogle className="text-2xl" />
          Sign in with Google
        </motion.button>
      </motion.form>

      <Toaster position="top-right" reverseOrder={false} />
    </main>
  );
};

export default Signup;
