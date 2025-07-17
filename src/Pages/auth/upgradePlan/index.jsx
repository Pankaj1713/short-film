import React, { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FaCheck } from "react-icons/fa6";
import { motion } from "framer-motion";
import Button from "../../../Components/common/button";
import { APIS } from "../../../api/endPoints";
import { getAPI, postAPI, putAPI } from "../../../api/services";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import Spinner from "../../../Components/common/spinner";

const UpgradePlans = ({ title }) => {
  const [plans, setPlans] = useState([]);
  const [loadingPlanId, setLoadingPlanId] = useState(null);

  const location = useLocation();
  const buyPlan = location?.state?.subscription;
  const [activeTab, setActiveTab] = useState("monthly");

  const handlePlanSelect = async (plan) => {
    setLoadingPlanId(plan._id);

    try {
      if (!buyPlan || buyPlan?.trial === true) {
        const response = await postAPI(`${APIS.BUY_SUBSCRIPTION}`, {
          subscriptionId: plan._id,
        });

        const redirectLink = response?.data?.redirectionLink;

        if (redirectLink) {
          window.location.href = redirectLink;
        } else {
          toast.error("Stripe redirection link not found");
        }
      } else {
        const response = await putAPI(`${APIS.UPGRADE_SUBSCRIPTION}`, {
          subscriptionId: plan._id,
        });

        if (response?.success) {
          toast.success("Subscription upgraded successfully");
          // Optionally navigate or update state
        } else {
          toast.error("Upgrade failed");
        }
      }
    } catch (error) {
      console.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoadingPlanId(null);
    }
  };

  useEffect(() => {
    const getPlans = async () => {
      const response = await getAPI(`${APIS.GET_PLANS}?type=${activeTab}`);
      setPlans(response?.data);
    };
    getPlans();
  }, [activeTab]);

  if (loadingPlanId) {
    <div className="flex justify-center items-center mt-6">
      <Spinner />
    </div>;
  }
  return (
    <>
      <section className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24 flex flex-col gap-y-5">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center uppercase font-bebas"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {title || "Choose Your Plan"}
        </motion.h2>

        {/* Toggle Buttons */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setActiveTab("monthly")}
            className={`px-10 md:px-20 py-2 rounded-l-lg ${
              activeTab === "monthly"
                ? "bg-primary text-white"
                : "bg-bgGray text-white"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setActiveTab("annual")}
            className={`px-10 md:px-20 py-2 rounded-r-lg ${
              activeTab === "annual"
                ? "bg-primary text-white"
                : "bg-bgGray text-white"
            }`}
          >
            Annual
          </button>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-6 mt-10">
          {plans.map((plan, index) => {
            const isFree = plan.amount === 0;
            const currentPlanId = buyPlan?.subscriptionId?._id;
            const isCurrentPlan = currentPlanId === plan._id;

            return (
              <motion.div
                key={index}
                className={`bg-[#181818] p-6 rounded-2xl text-center shadow-lg flex flex-col justify-between ${
                  isCurrentPlan ? "opacity-50 cursor-not-allowed" : ""
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wide">
                    {plan.name}
                  </h3>
                  <p className="text-3xl font-extrabold mt-1">${plan.amount}</p>

                  <ul className="mt-6 space-y-3 text-base text-left">
                    <li className="flex justify-between items-center px-1">
                      <span className="w-3/4">{plan?.description}</span>
                      {isFree && plan?.description === "FREE" ? (
                        <FaCheck className="text-green-500 text-lg" />
                      ) : (
                        <RxCross2 className="text-red-500 text-lg" />
                      )}
                    </li>

                    <li className="flex justify-between items-center px-1">
                      <span className="w-3/4">Ads Included</span>
                      {plan.addsIncluded ? (
                        <FaCheck className="text-green-500 text-lg" />
                      ) : (
                        <RxCross2 className="text-red-500 text-lg" />
                      )}
                    </li>
                    <li className="flex justify-between items-center px-1">
                      <span className="w-3/4">Download Allowed</span>
                      {plan.download ? (
                        <FaCheck className="text-green-500 text-lg" />
                      ) : (
                        <RxCross2 className="text-red-500 text-lg" />
                      )}
                    </li>
                    <li className="flex justify-between items-center px-1">
                      <span className="w-3/4">Devices</span>
                      <span className="flex items-center gap-1">
                        {plan.devices}
                      </span>
                    </li>
                    <li className="flex justify-between items-center px-1">
                      <span className="w-3/4">Quality</span>
                      <span className="flex items-center gap-1">
                        {plan.quality}
                      </span>
                    </li>
                  </ul>
                </div>

                <Button
                  variant="secondary"
                  disabled={loadingPlanId === plan._id || isCurrentPlan}
                  onClick={() => !isCurrentPlan && handlePlanSelect(plan)}
                >
                  {isCurrentPlan
                    ? "Current Plan"
                    : loadingPlanId === plan._id
                    ? "Processing..."
                    : "Proceed to Payment"}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default UpgradePlans;
