import React, { useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Button from "../../../Components/common/button";
import { getAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../router/routes";
import Spinner from "../../../Components/common/spinner";
import { use } from "react";

const SubscriptionPlan = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [subscription, setSubscription] = useState(null);
  const [showCardForm, setShowCardForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  useEffect(() => {
    const getsetSubscriptionData = async () => {
      setIsLoading(true);
      try {
        const response = await getAPI(APIS.PROFILE);
        setSubscription(response?.data?.subscription);
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getsetSubscriptionData();
  }, []);

  const getNextDueDate = () => {
    if (!subscription?.expiresAt || !subscription?.subscriptionId?.type)
      return null;

    const startDate = moment.unix(subscription.expiresAt);
    let nextDate;

    if (subscription.subscriptionId.type === "monthly") {
      nextDate = startDate.add(1, "month");
    } else if (
      subscription.subscriptionId.type === "yearly" ||
      subscription.subscriptionId.type === "annual"
    ) {
      nextDate = startDate.add(1, "year");
    } else {
      return null;
    }

    return nextDate.format("MMMM D, YYYY");
  };

  const isExpired = subscription?.expire;

  const handleCardSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);

    const { token, error } = await stripe.createToken(cardElement);

    if (error) {
      console.error("Stripe Error:", error.message);
    }
  };

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      const res = await getAPI(APIS.MANAGE_SUBSCRIPTION);
      const redirectUrl = res?.data?.redirectionLink;

      if (redirectUrl) {
        window.location.href = redirectUrl;
      } else {
        console.error("Redirection link not found in response.");
      }
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <h1 className="text-2xl md:text-5xl font-bold mb-6 md:mb-8 uppercase font-bebas">
        Subscription
      </h1>

      {isLoading ? (
        <div className="flex justify-center items-center h-screen bg-secondary">
          <Spinner />
        </div>
      ) : (
        <div className="flex flex-col gap-y-5">
          {subscription ? (
            <div className="bg-bgGray p-5 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-col gap-y-3">
                {subscription?.subscriptionId ? (
                  <>
                    <div className="text-2xl text-paragraphColor capitalize">
                      {subscription.subscriptionId.name} (
                      {subscription.subscriptionId.type})
                    </div>

                    <div className="text-3xl md:text-5xl font-bold">
                      € {subscription.subscriptionId.amount}{" "}
                      {subscription.subscriptionId.type === "yearly"
                        ? "/ year"
                        : subscription.subscriptionId.type === "monthly"
                        ? "/ month"
                        : ""}
                    </div>

                    <div className="mt-2 font-medium">
                      {!!isExpired ? (
                        <span className="text-red-500">
                          Your plan has expired
                        </span>
                      ) : (
                        <span className="text-paragraphColor">
                          {subscription?.trial
                            ? ""
                            : `Next due date: ${getNextDueDate() || "—"}`}
                        </span>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-2xl text-paragraphColor">
                      No active subscription
                    </div>
                    <div className="text-lg text-white mt-1">
                      Subscribe now to access premium features.
                    </div>
                  </>
                )}
              </div>

              <Button
                variant="primary"
                onClick={() =>
                  navigate(ROUTES.UPGRADE_PLAN, { state: { subscription } })
                }
              >
                {!subscription?.subscriptionId
                  ? "Buy Plan"
                  : isExpired
                  ? "Renew Subscription"
                  : "Manage Subscription"}
              </Button>
            </div>
          ) : (
            <div className="bg-bgGray p-5 rounded-xl flex justify-between items-center">
              <div>
                <div className="text-2xl text-paragraphColor font-semibold mb-2">
                  No active subscription
                </div>
                <div className="text-paragraphColor">
                  You haven’t subscribed to any plan yet.
                </div>
              </div>

              <Button
                variant="primary"
                onClick={() => navigate(ROUTES.UPGRADE_PLAN)}
              >
                Buy Plan
              </Button>
            </div>
          )}

          <div className="bg-bgGray p-5 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col gap-y-3">
              <h2 className="text-2xl text-paragraphColor capitalize">
                Payment details
              </h2>
              <p className="text-3xl md:text-5xl font-bold">************6003</p>
            </div>
            <Button
              disabled={loading}
              variant="primary"
              onClick={handleSubscribe}
            >
              {loading ? "Updating..." : "Update Payment Method"}
            </Button>
          </div>

          {/* Add Bank/Card Section */}
          <div className="mt-6 bg-bgGray p-5 rounded-xl">
            <h2 className="text-xl font-semibold mb-3">
              Add Card for Payments
            </h2>
            {!showCardForm ? (
              <Button onClick={() => setShowCardForm(true)} variant="secondary">
                Add Card
              </Button>
            ) : (
              <form onSubmit={handleCardSubmit} className="max-w-md">
                <div className="p-3 rounded bg-white text-black mb-4">
                  <CardElement />
                </div>
                <Button type="submit" variant="primary">
                  Save Card
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionPlan;
