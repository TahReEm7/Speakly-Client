import React, { useContext, useState } from 'react';
import { Helmet } from 'react-helmet';
import { FaCrown } from 'react-icons/fa';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';

const Membership = () => {
  const { user } = useContext(AuthContext); // Make sure this is defined in your context
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (!user) {
      toast.error("Please login first.");
      return;
    }

    setIsProcessing(true);

    // Simulate payment process
    setTimeout(async () => {
      setIsProcessing(false);

      try {
        // Update user's membership status
        await updateUserMembership(true);

        Swal.fire({
          title: "🎉 Membership Activated!",
          text: "You are now a Gold Member.",
          icon: "success",
          confirmButtonText: "Awesome!",
        });

        toast.success("Gold Membership granted!");
      } catch (error) {
        console.error(error);
        toast.error("Payment failed. Try again.");
      }
    }, 2000);
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-10 bg-white shadow-lg rounded-xl text-center">
      <Helmet>
        <title>Membership || Speakly</title>
      </Helmet>

      <FaCrown className="text-yellow-500 text-5xl mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Become a Gold Member</h1>
      <p className="text-gray-600 mb-4">
        Pay <span className="text-blue-600 font-semibold">N Taka / Dollar</span> to unlock:
      </p>

      <ul className="text-left text-gray-700 mb-6 space-y-2">
        <li>✅ More than 5 posts</li>
        <li>✅ Gold badge on profile</li>
        <li>✅ Priority support & features</li>
      </ul>

      <button
        onClick={handlePayment}
        disabled={isProcessing}
        className={`btn btn-primary w-full ${isProcessing && "btn-disabled"}`}
      >
        {isProcessing ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default Membership;
