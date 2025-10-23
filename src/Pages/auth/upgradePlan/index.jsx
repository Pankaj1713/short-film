import React, { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FaCheck } from "react-icons/fa6";
import { motion } from "framer-motion";
import Button from "../../../Components/common/button";
import Spinner from "../../../Components/common/spinner";
import { APIS } from "../../../api/endPoints";
import { getAPI, postAPI, putAPI } from "../../../api/services";
import { toast } from "react-toastify";

const UpgradePlans = ({ title }) => {
  const [plans, setPlans] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loadingPlanId, setLoadingPlanId] = useState(null);
  const [activeTab, setActiveTab] = useState("monthly");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlansAndProfile();
  }, [activeTab]);

  const fetchPlansAndProfile = async () => {
    setLoading(true);
    try {
      const [plansResponse, profileResponse] = await Promise.all([
        getAPI(`${APIS.GET_PLANS}?type=${activeTab}`),
        getAPI(APIS.PROFILE),
      ]);

      setPlans(plansResponse?.data || []);
      setProfile(profileResponse?.data || {});
    } catch (error) {
      console.error("Error fetching plans or profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlanSelect = async (plan) => {
    setLoadingPlanId(plan._id);
    try {
      const isTrial = profile?.subscription?.trial;

      const payload = { subscriptionId: plan._id };

      const response = isTrial
        ? await postAPI(APIS.BUY_SUBSCRIPTION, payload)
        : await putAPI(APIS.UPGRADE_SUBSCRIPTION, payload);

      if (response?.statusCode === 200 || response?.data?.redirectionLink) {
        if (response.data?.redirectionLink) {
          window.location.href = response.data.redirectionLink;
        } else {
          toast.success("Subscription upgraded successfully");
          fetchPlansAndProfile();
        }
        // window.location.reload();
      } else {
        toast.error("Subscription failed");
      }
    } catch (error) {
      console.error("Upgrade error:", error);
    } finally {
      setLoadingPlanId(null);
    }
  };

  const currentPlanId = profile?.subscription?.subscriptionId?._id;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <Spinner />
      </div>
    );
  }

  return (
    <section className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24 flex flex-col gap-y-5">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center uppercase font-bebas"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {title || "Choose Your Plan"}
      </motion.h2>

      {/* Toggle Monthly/Annual */}
      <div className="flex justify-center mt-6">
        {["monthly", "annual"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-10 md:px-20 py-2 ${
              activeTab === tab
                ? "bg-primary text-white"
                : "bg-bgGray text-white"
            } ${tab === "monthly" ? "rounded-l-lg" : "rounded-r-lg"}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 mt-10">
        {plans.map((plan, index) => {
          const isCurrentPlan = currentPlanId === plan._id;
          const isProcessing = loadingPlanId === plan._id;

          return (
            <motion.div
              key={plan._id}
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
                <p className="text-3xl font-extrabold mt-1">£ {plan.amount}</p>

                <ul className="mt-6 space-y-3 text-base text-left">
                  {/* Static fields */}
                  <li className="flex justify-between items-center px-1">
                    <span className="w-3/4">{plan.description}</span>
                    <FaCheck className="text-green-500 text-lg" />
                  </li>

                  <li className="flex justify-between items-center px-1">
                    <span className="w-3/4">Devices</span>
                    <span>{plan.devices}</span>
                  </li>

                  <li className="flex justify-between items-center px-1">
                    <span className="w-3/4">Quality</span>
                    <span>{plan.quality}</span>
                  </li>

                  {/* Dynamic feature fields */}
                  {Object.entries(plan)
                    .filter(([key, value]) => {
                      const excluded = [
                        "_id",
                        "name",
                        "amount",
                        "type",
                        "description",
                        "features",
                        "duration",
                        "devices",
                        "quality",
                        "resolution",
                        "sub_name",
                        "priceId",
                        "productId",
                        "isDeleted",
                        "createdAt",
                        "updatedAt",
                        "__v",
                        "viewingMinutes",
                      ];
                      return (
                        typeof value === "boolean" && !excluded.includes(key)
                      );
                    })
                    .map(([key, value], idx) => (
                      <li
                        key={idx}
                        className="flex justify-between items-center px-1"
                      >
                        <span className="w-3/4">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}{" "}
                        </span>
                        {value ? (
                          <FaCheck className="text-green-500 text-lg" />
                        ) : (
                          <RxCross2 className="text-red-500 text-lg" />
                        )}
                      </li>
                    ))}
                </ul>
              </div>

              {plan.name !== "free" && (
                <Button
                  variant="secondary"
                  disabled={isCurrentPlan || isProcessing}
                  onClick={() => !isCurrentPlan && handlePlanSelect(plan)}
                  className={`w-full ${
                    isCurrentPlan || isProcessing
                      ? "opacity-50 cursor-not-allowed white"
                      : ""
                  }`}
                >
                  {isCurrentPlan
                    ? "Current Plan"
                    : isProcessing
                    ? "Processing..."
                    : "Proceed to Payment"}
                </Button>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default UpgradePlans;

// import React, { useEffect, useState } from "react";
// import { RxCross2 } from "react-icons/rx";
// import { FaCheck } from "react-icons/fa6";
// import { motion } from "framer-motion";
// import Button from "../../../Components/common/button";
// import Spinner from "../../../Components/common/spinner";
// import { APIS } from "../../../api/endPoints";
// import { getAPI, postAPI, putAPI, deleteAPI } from "../../../api/services";
// import { toast } from "react-toastify";

// const UpgradePlans = ({ title }) => {
//   const [plans, setPlans] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [loadingPlanId, setLoadingPlanId] = useState(null);
//   const [activeTab, setActiveTab] = useState("monthly");
//   const [loading, setLoading] = useState(true);
//   const [showCancelModal, setShowCancelModal] = useState(false);

//   useEffect(() => {
//     fetchPlansAndProfile();
//   }, [activeTab]);

//   const fetchPlansAndProfile = async () => {
//     setLoading(true);
//     try {
//       const [plansResponse, profileResponse] = await Promise.all([
//         getAPI(`${APIS.GET_PLANS}?type=${activeTab}`),
//         getAPI(APIS.PROFILE),
//       ]);

//       setPlans(plansResponse?.data || []);
//       setProfile(profileResponse?.data || {});
//     } catch (error) {
//       console.error("Error fetching plans or profile:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePlanSelect = async (plan) => {
//     setLoadingPlanId(plan._id);
//     try {
//       const isTrial = profile?.subscription?.trial;
//       const payload = { subscriptionId: plan._id };

//       const response = isTrial
//         ? await postAPI(APIS.BUY_SUBSCRIPTION, payload)
//         : await putAPI(APIS.UPGRADE_SUBSCRIPTION, payload);

//       if (response?.statusCode === 200 || response?.data?.redirectionLink) {
//         if (response.data?.redirectionLink) {
//           window.location.href = response.data.redirectionLink;
//         } else {
//           toast.success("Subscription upgraded successfully");
//           fetchPlansAndProfile();
//         }
//         window.location.reload();
//       } else {
//         toast.error("Subscription failed");
//       }
//     } catch (error) {
//       console.error("Upgrade error:", error);
//     } finally {
//       setLoadingPlanId(null);
//     }
//   };

//   const handleCancelSubscription = async () => {
//     setLoadingPlanId("cancel");
//     try {
//       const response = await deleteAPI(APIS.CANCEL_SUBSCRIPTION);

//       if (response?.statusCode === 200) {
//         toast.success("Subscription cancelled successfully");
//         setShowCancelModal(false);
//         fetchPlansAndProfile();
//       } else {
//         toast.error("Failed to cancel subscription");
//       }
//     } catch (error) {
//       console.error("Cancel subscription error:", error);
//       toast.error("Something went wrong");
//     } finally {
//       setLoadingPlanId(null);
//     }
//   };

//   const currentPlanId = profile?.subscription?.subscriptionId?._id;

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-black">
//         <Spinner />
//       </div>
//     );
//   }

//   return (
//     <section className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24 flex flex-col gap-y-5">
//       <motion.h2
//         className="text-3xl md:text-4xl font-bold text-center uppercase font-bebas"
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         {title || "Choose Your Plan"}
//       </motion.h2>

//       {/* Toggle Monthly/Annual */}
//       <div className="flex justify-center mt-6">
//         {["monthly", "annual"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-10 md:px-20 py-2 ${
//               activeTab === tab
//                 ? "bg-primary text-white"
//                 : "bg-bgGray text-white"
//             } ${tab === "monthly" ? "rounded-l-lg" : "rounded-r-lg"}`}
//           >
//             {tab.charAt(0).toUpperCase() + tab.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Plan Cards */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 mt-10">
//         {plans.map((plan, index) => {
//           const isCurrentPlan = currentPlanId === plan._id;
//           const isProcessing = loadingPlanId === plan._id;

//           return (
//             <motion.div
//               key={plan._id}
//               className={`bg-[#181818] p-6 rounded-2xl text-center shadow-lg flex flex-col justify-between ${
//                 isCurrentPlan ? "border border-primary" : ""
//               }`}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.2 }}
//               viewport={{ once: true }}
//             >
//               <div className="mb-5">
//                 <h3 className="text-sm font-semibold text-primary uppercase tracking-wide">
//                   {plan.name}
//                 </h3>
//                 <p className="text-3xl font-extrabold mt-1">£ {plan.amount}</p>

//                 <ul className="mt-6 space-y-3 text-base text-left">
//                   {/* Static fields */}
//                   <li className="flex justify-between items-center px-1">
//                     <span className="w-3/4">{plan.description}</span>
//                     <FaCheck className="text-green-500 text-lg" />
//                   </li>

//                   <li className="flex justify-between items-center px-1">
//                     <span className="w-3/4">Devices</span>
//                     <span>{plan.devices}</span>
//                   </li>

//                   <li className="flex justify-between items-center px-1">
//                     <span className="w-3/4">Quality</span>
//                     <span>{plan.quality}</span>
//                   </li>

//                   {/* Dynamic feature fields */}
//                   {Object.entries(plan)
//                     .filter(([key, value]) => {
//                       const excluded = [
//                         "_id",
//                         "name",
//                         "amount",
//                         "type",
//                         "description",
//                         "features",
//                         "duration",
//                         "devices",
//                         "quality",
//                         "resolution",
//                         "sub_name",
//                         "priceId",
//                         "productId",
//                         "isDeleted",
//                         "createdAt",
//                         "updatedAt",
//                         "__v",
//                         "viewingMinutes",
//                       ];
//                       return (
//                         typeof value === "boolean" && !excluded.includes(key)
//                       );
//                     })
//                     .map(([key, value], idx) => (
//                       <li
//                         key={idx}
//                         className="flex justify-between items-center px-1"
//                       >
//                         <span className="w-3/4">
//                           {key
//                             .replace(/([A-Z])/g, " $1")
//                             .replace(/^./, (str) => str.toUpperCase())}{" "}
//                         </span>
//                         {value ? (
//                           <FaCheck className="text-green-500 text-lg" />
//                         ) : (
//                           <RxCross2 className="text-red-500 text-lg" />
//                         )}
//                       </li>
//                     ))}
//                 </ul>
//               </div>

//               {plan.name !== "free" && (
//                 <>
//                   <Button
//                     variant="secondary"
//                     disabled={isCurrentPlan || isProcessing}
//                     onClick={() => !isCurrentPlan && handlePlanSelect(plan)}
//                     className={`w-full ${
//                       isCurrentPlan || isProcessing
//                         ? "opacity-50 cursor-not-allowed"
//                         : ""
//                     }`}
//                   >
//                     {isCurrentPlan
//                       ? "Current Plan"
//                       : isProcessing
//                       ? "Processing..."
//                       : "Proceed to Payment"}
//                   </Button>

//                   {/* Cancel Button for Current Plan */}
//                   {isCurrentPlan && (
//                     <Button
//                       variant="danger"
//                       className="mt-3 w-full"
//                       onClick={() => setShowCancelModal(true)}
//                       disabled={loadingPlanId === "cancel"}
//                     >
//                       {loadingPlanId === "cancel"
//                         ? "Cancelling..."
//                         : "Cancel Subscription"}
//                     </Button>
//                   )}
//                 </>
//               )}
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* Cancel Confirmation Modal */}
//       {showCancelModal && (
//         <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
//           <motion.div
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ duration: 0.3 }}
//             className="bg-[#1f1f1f] rounded-2xl p-6 w-11/12 max-w-md text-center shadow-xl"
//           >
//             <h3 className="text-xl font-semibold mb-4 text-white">
//               Cancel Subscription
//             </h3>
//             <p className="text-gray-300 mb-6">
//               Are you sure you want to cancel your subscription? You’ll lose
//               access immediately.
//             </p>

//             <div className="flex justify-center gap-4">
//               <Button
//                 variant="secondary"
//                 onClick={() => setShowCancelModal(false)}
//                 className="w-1/2"
//               >
//                 No
//               </Button>
//               <Button
//                 variant="primary"
//                 onClick={handleCancelSubscription}
//                 className="w-1/2"
//                 disabled={loadingPlanId === "cancel"}
//               >
//                 {loadingPlanId === "cancel" ? "Cancelling..." : "Yes"}
//               </Button>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default UpgradePlans;
