import React, { use, useState } from "react";
import { BsEyeFill, BsEyeSlash } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet";
import { AuthContext } from "../Context/AuthContext";
import { saveUserToDb } from "../Components/saveUserToDb/saveUserToDb";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Signup = () => {
  const { createUser, googleSignIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const [active, setActive] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [passwordRules, setPasswordRules] = useState({
    length: false,
    lowercase: false,
    uppercase: false,
  });

  const handleRegister = (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value;
  const photoURL = form.photoURL.value;
  const email = form.email.value;
  const password = form.password.value;
  const termsAccepted = form.checkbox.checked;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const urlRegex = /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg|webp))$/i;

  // Validate terms
  if (!termsAccepted) {
    toast.error("You must agree to the Terms and Privacy Policy.");
    return;
  }

  // Validate email
  if (!emailRegex.test(email)) {
    toast.error("Please enter a valid email address.");
    return;
  }

  // Validate photo URL
  if (!urlRegex.test(photoURL)) {
    toast.error("Please provide a valid image URL.");
    return;
  }

  // Validate password rules
  const allValid = Object.values(passwordRules).every(Boolean);
  if (!allValid) {
    toast.error("Please meet all password requirements.");
    return;
  }

  // Validate password match
  if (password !== confirmPassword) {
    toast.error("Passwords do not match.");
    return;
  }

  // If all validation passes
 createUser(email, password)
  .then(async (result) => {
    const user = result.user;
    await updateProfile(user, { displayName: name, photoURL: photoURL });
    await saveUserToDb(user); 
    toast.success("Registration successful!");
    navigate("/login");
  })
  .catch((error) => {
    toast.error("Registration failed: " + error.message);
  });
};


const handleGoogleLogIn = () => {
  googleSignIn()
    .then(async (result) => {
      await saveUserToDb(result.user); // ✅ Important
      toast.success("Signed in with Google!");
      navigate(from, { replace: true });
    })
    .catch(() => setError("Google sign-in failed."));
};
  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setPasswordRules({
      length: val.length >= 6,
      lowercase: /[a-z]/.test(val),
      uppercase: /[A-Z]/.test(val),
    });
  };

  return (
    <main className="w-full min-h-screen bg-gradient-to-br from-green-400 to-green-200 flex items-center justify-center p-6">
       <Helmet>
              <title>Registration || Speakly</title>
            </Helmet>
      <motion.form
        onSubmit={handleRegister}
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

        {error && (
          <motion.p
            className="text-red-600 text-center font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.p>
        )}

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          variants={fadeIn}
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="input input-bordered w-full"
            required
          />
          <input
            type="text"
            name="photoURL"
            placeholder="Photo URL"
            className="input input-bordered w-full"
            required
          />
        </motion.div>

        <motion.input
          type="email"
          name="email"
          placeholder="Email"
          className="input input-bordered w-full"
          required
          variants={fadeIn}
        />

        <motion.div
          className="flex flex-col sm:flex-row gap-4 w-full"
          variants={fadeIn}
        >
          <div className="relative w-full">
            <input
              name="password"
              type={active ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              className="input input-bordered w-full"
              required
            />
            {active ? (
              <BsEyeSlash
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer"
                onClick={() => setActive(false)}
              />
            ) : (
              <BsEyeFill
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer"
                onClick={() => setActive(true)}
              />
            )}
          </div>

          <div className="relative w-full">
            <input
              type={active ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="input input-bordered w-full"
              required
            />
            {active ? (
              <BsEyeSlash
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer"
                onClick={() => setActive(false)}
              />
            ) : (
              <BsEyeFill
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer"
                onClick={() => setActive(true)}
              />
            )}
          </div>
        </motion.div>

        <motion.div
          className="text-sm space-y-1 text-gray-600"
          variants={fadeIn}
        >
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

        <motion.label
          htmlFor="checkbox"
          className="cursor-pointer text-gray-600 flex gap-2 items-start"
          variants={fadeIn}
        >
          <input
            type="checkbox"
            name="checkbox"
            id="checkbox"
            className="mt-1"
          />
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

        <motion.button
          type="submit"
          className="btn btn-outline btn-success w-full"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Register
        </motion.button>

        <motion.div
          className="flex items-center justify-center gap-2 text-gray-700"
          variants={fadeIn}
        >
          Already have an account?
          <Link to="/login" className="text-green-600 underline">
            Login
          </Link>
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-3"
          variants={fadeIn}
        >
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

export default Signup;
