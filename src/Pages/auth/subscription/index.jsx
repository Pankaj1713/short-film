import React, { useEffect, useState } from "react";
import Button from "../../../Components/common/button";
import { getAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../router/routes";
import Spinner from "../../../Components/common/spinner";
import CardForm from "../../../Components/common/stripeCard";

const SubscriptionPlan = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [subscription, setSubscription] = useState(null);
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

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <h1 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 uppercase">
        Subscription
      </h1>
      {isLoading ? (
        <div className="flex justify-center items-center h-screen bg-secondary">
          <Spinner />
        </div>
      ) : (
        <div className=" flex flex-col gap-y-5">
          {subscription ? (
            <div className="bg-bgGray p-5 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                {/* If the user has a subscription */}
                {subscription?.subscriptionId ? (
                  <>
                    {/* Plan Name and Type */}
                    <div className="text-2xl text-paragraphColor capitalize">
                      {subscription.subscriptionId.name} (
                      {subscription.subscriptionId.type})
                    </div>

                    {/* Plan Amount */}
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
                          Next due date: {getNextDueDate() || "—"}
                        </span>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Fallback content for no subscription */}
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
                Choose a Plan
              </Button>
            </div>
          )}

          {/* <div className="bg-bgGray p-5 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <div className="text-2xl text-paragraphColor capitalize">
                Payment details
              </div>

              <div className="text-3xl md:text-5xl font-bold">
                ***********6003
              </div>
            </div>

            <Button
              variant="primary"
              onClick={() => navigate(ROUTES.UPGRADE_PLAN)}
            >
              Update Payment Method
            </Button>
          </div> */}

          {/* <div className="bg-secondary min-h-screen text-white px-4 pt-20">
            <h2 className="text-3xl mb-6 font-bold text-center">
              Add Payment Method
            </h2>
            <CardForm />
          </div> */}
        </div>
      )}
    </div>
  );
};

export default SubscriptionPlan;
