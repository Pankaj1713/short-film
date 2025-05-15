import React from "react";
import Button from "../../../Components/common/button";

const SubscriptionPlan = () => {
  const subscription = {
    plan: "Premium (Monthly)",
    price: "$9.99 / month",
    renewalDate: "2025-05-01",
  };

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="bg-bgGray px-5 py-3 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <div className="text-2xl text-paragraphColor">
            {subscription.plan}
          </div>
          <div className="text-3xl md:text-5xl font-bold">
            {subscription.price}
          </div>
          <div className="text-paragraphColor">
            Next due date:{" "}
            {new Date(subscription.renewalDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
        <Button variant="primary">Upgrade Subscription</Button>
      </div>
    </div>
  );
};

export default SubscriptionPlan;
