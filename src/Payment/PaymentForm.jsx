import React, { useContext, useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      fontFamily: '"Inter", sans-serif',
      "::placeholder": { color: "#326dba" },
      padding: "14px 16px",
    },
    invalid: {
      color: "#e53e3e",
      iconColor: "#e53e3e",
    },
  },
};

const PaymentForm = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");

  const amount = 9.99;
  const amountInCents = Math.round(amount * 100);

  useEffect(() => {
    if (!user) return;
    setError("");
    setClientSecret("");
    axiosSecure
      .post("/create-payment-intent", {
        amountInCents,
        email,
        membershipType: "gold",
      })
      .then((res) => {
        if (res.data.clientSecret) setClientSecret(res.data.clientSecret);
        else throw new Error("Failed to get payment intent.");
      })
      .catch(() => setError("Payment initialization failed. Please refresh."));
  }, [user, axiosSecure, amountInCents, email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!stripe || !elements) {
      setError("Stripe has not loaded yet.");
      return;
    }
    if (!clientSecret) {
      setError("Payment is not ready yet.");
      return;
    }
    if (!name.trim() || !email.trim()) {
      setError("Please provide name and email.");
      return;
    }

    setProcessing(true);

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setError("Card details not found.");
      setProcessing(false);
      return;
    }

    const { error: pmError, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
      billing_details: { name, email },
    });

    if (pmError) {
      setError(pmError.message);
      setProcessing(false);
      return;
    }

    const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: paymentMethod.id,
    });

    if (confirmError) {
      setError(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      try {
        const paymentData = {
          email,
          amount,
          transactionId: paymentIntent.id,
          membership: "gold",
          date: new Date().toISOString(),
          name,
        };

        const res = await axiosSecure.post("/payments", paymentData);

        // Patch user badge but don't block if it fails
        try {
          await axiosSecure.patch(`/users/${email}`, { badge: "gold" });
        } catch (patchErr) {
          console.warn("Failed to update user badge, but payment succeeded", patchErr);
        }

        await Swal.fire({
          icon: "success",
          title: "Payment Successful! 🎉",
          html: `
            <p>🎉 <strong>Congratulations!</strong> You're now a <strong>Gold Member</strong>! 🏅</p>
            <br>
            <p>You've officially unlocked <strong>Gold Member</strong> status — and with that comes exclusive perks!</p>
            <p>🌟 You can now <strong>post more than 5 posts</strong>, enjoy greater flexibility, and make your voice heard even more in the community.</p>
            <br>
            <p>Keep shining and contributing — the best is yet to come! 🚀</p>
          `,
          confirmButtonText: "Go to Dashboard",
          timer: 8000,
        });

        navigate("/dashboard/profile");
      } catch (err) {
        console.error("Payment succeeded, but error after:", err);
        navigate("/dashboard/profile"); // redirect anyway
      }
    } else {
      setError("Payment failed. Please try again.");
    }

    setProcessing(false);
  };

  return (
    <div className="max-w-lg mx-auto mt-16 p-10 bg-base-300 rounded-xl shadow-lg" aria-busy={processing}>
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-500">Gold Membership Payment</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block mb-2 font-medium text-gray-700">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={processing}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block mb-2 font-medium text-gray-700">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={processing}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Card Element */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">Credit or Debit Card</label>
          <div className="p-3 border border-gray-300 rounded-md bg-gray-50">
            <CardElement options={CARD_ELEMENT_OPTIONS} />
          </div>
        </div>

        {/* Error message */}
        {error && <p className="text-red-600 mt-2 text-center">{error}</p>}

        {/* Submit button */}
        <button
          type="submit"
          disabled={!stripe || !clientSecret || processing}
          className={`w-full py-3 rounded-md text-white font-semibold transition ${
            processing ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          } flex justify-center items-center gap-2`}
        >
          {processing && (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
          )}
          {processing ? "Processing Payment..." : `Pay $${amount.toFixed(2)}`}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
