import React, { useContext } from "react";
import { Helmet } from "react-helmet";
import { FaCrown } from "react-icons/fa";
import toast from "react-hot-toast";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const Membership = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handlePayClick = () => {
    if (!user) {
      toast.error("Please login to continue");
      return navigate("/login", { state: { from: "/membership" } });
    }

    // ✅ Redirect to Stripe payment page route
    navigate("/payment");
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-10 bg-base-200 shadow-lg rounded-xl text-center">
      <Helmet>
        <title>Membership || Speakly</title>
      </Helmet>

      <FaCrown className="text-yellow-500 text-5xl mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Become a Gold Member</h1>
      <p className="600 mb-4">
        Pay <span className="text-blue-600 font-semibold">$9.99</span> to unlock:
      </p>

      <ul className="text-left 700 mb-6 space-y-2">
        <li>✅ More than 5 posts</li>
        <li>✅ Gold badge on profile</li>
        <li>✅ Priority support & features</li>
      </ul>

      <button onClick={handlePayClick} className="btn btn-primary w-full">
        Pay Now
      </button>
    </div>
  );
};

export default Membership;
