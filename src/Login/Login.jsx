import React, { useContext, useState } from "react";
import { BsEyeFill, BsEyeSlash } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet";
import { AuthContext } from "../Context/AuthContext";
import { useForm } from "react-hook-form";
import { saveUserToDb } from "../Components/saveUserToDb/saveUserToDb";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Login = () => {
  const { signInUser, googleSignIn } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";
  

  const [active, setActive] = useState(false);
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const onSubmit = ({ email, password }) => {
    setAuthError("");

    signInUser(email, password)
      .then(() => {
        toast.success("Logged in successfully!");
        navigate(from, { replace: true });
      })
      .catch((err) => {
        setAuthError("Login failed: " + err.message);
      });
  };

const handleGoogleLogIn = () => {
  googleSignIn()
    .then(async (result) => {
      await saveUserToDb(result.user); 
      toast.success("Signed in with Google!");
      navigate(from, { replace: true });
    })
    .catch(() => setError("Google sign-in failed."));
};

  return (
    <main className="w-full min-h-screen bg-gradient-to-br from-green-400 to-green-200 flex items-center justify-center p-6">
      <Helmet>
        <title>Login || Speakly</title>
      </Helmet>
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full sm:w-[500px] bg-base-200 rounded-xl sm:py-8 sm:px-10 p-6 shadow-xl flex flex-col gap-6"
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
          Welcome Back
        </motion.h3>

        {authError && (
          <motion.p
            className="text-red-600 text-center font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {authError}
          </motion.p>
        )}

        {/* Email */}
        <motion.div className="w-full" variants={fadeIn}>
          <input
            type="email"
            placeholder="Email"
            className={`input input-bordered w-full ${errors.email ? "border-red-500" : ""}`}
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Enter a valid email address.",
              },
            })}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </motion.div>

        {/* Password */}
        <motion.div className="relative w-full" variants={fadeIn}>
          <input
            type={active ? "text" : "password"}
            placeholder="Password"
            className={`input input-bordered w-full ${errors.password ? "border-red-500" : ""}`}
            {...register("password", {
              required: "Password is required.",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters.",
              },
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}

          {active ? (
            <BsEyeSlash
              className="absolute top-1/2 right-3 transform -translate-y-1/2 500 cursor-pointer"
              onClick={() => setActive(false)}
            />
          ) : (
            <BsEyeFill
              className="absolute top-1/2 right-3 transform -translate-y-1/2 500 cursor-pointer"
              onClick={() => setActive(true)}
            />
          )}
        </motion.div>

        {/* Submit */}
        <motion.button
          type="submit"
          className="btn btn-outline btn-success w-full"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Login
        </motion.button>

        <motion.div className="flex items-center justify-center gap-2 700" variants={fadeIn}>
          Don’t have an account?
          <Link to="/registration" className="text-green-600 underline">
            Register
          </Link>
        </motion.div>

        <motion.div className="flex items-center justify-center gap-3" variants={fadeIn}>
          <hr className="w-[40%] border-gray-400" />
          <span className="500">or</span>
          <hr className="w-[40%] border-gray-400" />
        </motion.div>

        <motion.button
          type="button"
          onClick={handleGoogleLogIn}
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

export default Login;
