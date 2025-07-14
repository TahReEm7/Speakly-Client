import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotAdminPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-base-100 p-6">
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 12 }}
        className="text-[100px] mb-6"
      >
        🚫
      </motion.div>

      <h1 className="text-4xl font-bold text-orange-500 mb-4">Access Denied</h1>
      <p className="text-lg text-gray-700 mb-6 max-w-xl">
        This page is restricted to admins only. You do not have permission to view it.
      </p>

      <div className="space-x-4">
        <button
          onClick={() => window.history.back()}
          className="btn btn-warning btn-outline"
        >
          ⬅ Go Back
        </button>
        <Link to="/" className="btn btn-success">
          🏠 Home
        </Link>
      </div>
    </div>
  );
};

export default NotAdminPage;
