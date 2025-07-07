import React, { useState, useContext } from "react";
import { BsEyeFill, BsEyeSlash } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";

import { AuthContext } from "../Contexts/AuthContext";
import { Helmet } from "react-helmet";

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
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formErrors, setFormErrors] = useState({});

  // Validate inputs and set errors dynamically
  const validate = (fieldName, value) => {
    let errors = { ...formErrors };

    if (fieldName === "email") {
      const emailRegex = /\S+@\S+\.\S+/;
      if (!value) {
        errors.email = "Email is required.";
      } else if (!emailRegex.test(value)) {
        errors.email = "Please enter a valid email address.";
      } else {
        delete errors.email;
      }
    }

    if (fieldName === "password") {
      if (!value) {
        errors.password = "Password is required.";
      } else if (value.length < 6) {
        errors.password = "Password must be at least 6 characters long.";
      } else {
        delete errors.password;
      }
    }

    setFormErrors(errors);
  };

  // Handle input changes and validate dynamically
  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    validate("email", val);
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    validate("password", val);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Final validation before submit
    validate("email", email);
    validate("password", password);

    if (Object.keys(formErrors).length > 0) {
      toast.error("Please fix the errors.");
      return;
    }

    signInUser(email, password)
      .then(() => {
        toast.success("Logged in successfully!");
        navigate(from, { replace: true });
      })
      .catch((err) => {
        setError("Login failed: " + err.message);
      });
  };

  const handleGoogleLogIn = () => {
    googleSignIn()
      .then((result) => {
        toast.success("Google sign-in successful!");
        navigate(from, { replace: true });
      })
      .catch(() => setError("Google sign-in failed."));
  };

  return (
    <main className="w-full min-h-screen bg-gradient-to-br from-green-400 to-green-200 flex items-center justify-center p-6">
       <Helmet>
        <title>Login || CircleUp</title>
      </Helmet>
      <motion.form
        onSubmit={handleLogin}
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

        {error && (
          <motion.p
            className="text-red-600 text-center font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.p>
        )}

        <motion.div className="w-full" variants={fadeIn}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className={`input input-bordered w-full ${formErrors.email ? "border-red-500" : ""}`}
            value={email}
            onChange={handleEmailChange}
            required
          />
          {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
        </motion.div>

        <motion.div className="relative w-full" variants={fadeIn}>
          <input
            type={active ? "text" : "password"}
            name="password"
            placeholder="Password"
            className={`input input-bordered w-full ${formErrors.password ? "border-red-500" : ""}`}
            value={password}
            onChange={handlePasswordChange}
            required
          />
          {formErrors.password && <p className="text-red-500 text-sm mt-1">{formErrors.password}</p>}

          {active ? (
            <BsEyeSlash
              className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer "
              onClick={() => setActive(false)}
            />
          ) : (
            <BsEyeFill
              className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer"
              onClick={() => setActive(true)}
            />
          )}
        </motion.div>

        <motion.button
          type="submit"
          className="btn btn-outline btn-success w-full"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Login
        </motion.button>

        <motion.div
          className="flex items-center justify-center gap-2 text-gray-700"
          variants={fadeIn}
        >
          Don’t have an account?
          <Link to="/registration" className="text-green-600 underline">
            Register
          </Link>
        </motion.div>

        <motion.div className="flex items-center justify-center gap-3" variants={fadeIn}>
          <hr className="w-[40%] border-gray-400" />
          <span className="text-gray-500">or</span>
          <hr className="w-[40%] border-gray-400" />
        </motion.div>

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

export default Login;
