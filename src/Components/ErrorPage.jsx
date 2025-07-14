import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-base-100 p-6">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="text-[100px] mb-6"
      >
        😢
      </motion.div>

      <h1 className="text-5xl font-bold text-red-600 mb-4">404 - Page Not Found</h1>
      <p className="text-lg text-gray-700 mb-6 max-w-xl">
        Oops! The page you're looking for doesn't exist.
      </p>

      <div className="space-x-4">
        <button
          onClick={() => window.history.back()}
          className="btn btn-warning btn-outline"
        >
          ⬅ Go Back
        </button>
        <Link
          to="/"
          className="btn btn-success"
        >
          🏠 Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
