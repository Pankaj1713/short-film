import React from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { toast } from "react-toastify";

const CardForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      toast.error("Stripe is not loaded yet.");
      return;
    }

    const cardElement = elements.getElement(CardElement);

    const { token, error } = await stripe.createToken(cardElement);

    if (error) {
      console.error("Stripe error:", error);
      toast.error(error.message);
    } else {
      console.log({ token });
      toast.success("Token created successfully!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
      <label className="block text-white font-medium">Card Details</label>
      <div className="border rounded-md p-3 bg-white">
        <CardElement />
      </div>

      <button
        type="submit"
        className="bg-primary text-white py-2 px-4 rounded hover:bg-opacity-90"
      >
        Submit Card
      </button>
    </form>
  );
};

export default CardForm;
