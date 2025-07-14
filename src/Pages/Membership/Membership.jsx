import React, { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { FaCrown } from "react-icons/fa";
import toast from "react-hot-toast";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const Membership = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const [membershipData, setMembershipData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payLoading, setPayLoading] = useState(false);

  useEffect(() => {
    if (!user?.email) {
      setMembershipData(null);
      setLoading(false);
      return;
    }

    const fetchMembership = async () => {
      try {
        setLoading(true);
        const res = await axiosSecure.get(`/payments/membership?email=${user.email}`);
        if (res.data && res.data.membership === "gold") {
          setMembershipData(res.data);
        } else {
          setMembershipData(null);
        }
      } catch (error) {
        console.error("Failed to fetch membership info:", error);
        toast.error("Failed to load membership info");
        setMembershipData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMembership();
  }, [user, axiosSecure]);

  const handlePayClick = () => {
    if (!user) {
      toast.error("Please login to continue");
      return navigate("/login", { state: { from: "/membership" } });
    }
    setPayLoading(true);
    setTimeout(() => {
      setPayLoading(false);
      navigate("/payment");
    }, 500);
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto mt-20 p-8 bg-base-100 rounded-xl shadow-md flex justify-center items-center">
        <svg
          className="animate-spin h-8 w-8 text-primary"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
        <span className="ml-3 text-lg text-gray-700">Loading membership info...</span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8 mt-16 bg-base-100 rounded-2xl shadow-xl border border-base-300">
      <Helmet>
        <title>Membership || Speakly</title>
      </Helmet>

      <div className="flex flex-col items-center mb-10">
        <FaCrown className="text-yellow-500 text-7xl mb-4 drop-shadow-md" />
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-wide">
          {membershipData ? "Gold Member Dashboard" : "Become a Gold Member"}
        </h1>
        {membershipData ? (
          <span className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800 animate-pulse">
            <FaCrown className="mr-1" /> Gold Member
          </span>
        ) : (
          <p className="mt-2 text-lg text-gray-600 max-w-md text-center">
            Unlock exclusive perks with our Gold Membership.
          </p>
        )}
      </div>

      {membershipData ? (
        <>
          <section className="mb-10 space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800">Your Membership Features</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                "More than 5 posts",
                "Gold badge on profile",
                "Priority support & exclusive features",
              ].map((feature) => (
                <li
                  key={feature}
                  className="flex items-center space-x-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4 shadow-sm"
                >
                  <FaCrown className="text-yellow-500 text-xl flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-base-200 rounded-lg border border-base-300 p-8 shadow-inner">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Payment Receipt
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-xl mx-auto text-gray-700">
              <div>
                <p className="mb-4">
                  <span className="font-semibold">Name:</span> {membershipData.name}
                </p>
                <p className="mb-4">
                  <span className="font-semibold">Email:</span> {membershipData.email}
                </p>
                <p className="mb-4">
                  <span className="font-semibold">Amount Paid:</span>{" "}
                  <span className="text-green-600 font-semibold">
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                    }).format(membershipData.amount)}
                  </span>
                </p>
              </div>
              <div>
                <p className="mb-4">
                  <span className="font-semibold">Transaction ID:</span> {membershipData.transactionId}
                </p>
                <p className="mb-4">
                  <span className="font-semibold">Membership Status:</span>{" "}
                  <span className="text-yellow-600 font-bold capitalize">
                    {membershipData.membership}
                  </span>
                </p>
                <p className="mb-4">
                  <span className="font-semibold">Payment Date:</span>{" "}
                  {new Date(membershipData.date).toLocaleString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <p className="mb-8 text-lg text-gray-700 max-w-xl mx-auto text-center">
            For just <span className="font-bold text-blue-600">$9.99</span>, gain access to:
          </p>

          <ul className="max-w-xl mx-auto space-y-4 mb-12 text-left text-gray-700 text-lg">
            {[
              "More than 5 posts",
              "Gold badge on profile",
              "Priority support & features",
            ].map((item) => (
              <li key={item} className="flex items-center space-x-3">
                <span className="text-green-500 font-bold text-xl">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={handlePayClick}
            disabled={payLoading}
            className={`btn btn-primary w-full max-w-sm mx-auto flex items-center justify-center space-x-2 ${
              payLoading ? "opacity-70 cursor-not-allowed" : "hover:scale-105 transition-transform"
            }`}
          >
            {payLoading && (
              <svg
                className="animate-spin h-5 w-5 mr-2 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
            )}
            <span>{payLoading ? "Redirecting..." : "Pay Now"}</span>
          </button>
        </>
      )}
    </div>
  );
};

export default Membership;
