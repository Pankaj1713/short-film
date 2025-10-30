import React, { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FaCheck } from "react-icons/fa6";
import { motion } from "framer-motion";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import Spinner from "../../../../Components/common/spinner";

const PricingPlans = ({ title }) => {
  const [plans, setPlans] = useState([]);
  const [activeTab, setActiveTab] = useState("monthly");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlansAndProfile();
  }, [activeTab]);

  const fetchPlansAndProfile = async () => {
    setLoading(true);
    try {
      const plansResponse = await getAPI(`${APIS.GET_PLANS}?type=${activeTab}`);
      setPlans(plansResponse?.data || []);
    } catch (error) {
      console.error("Error fetching plans or profile:", error);
    } finally {
      setLoading(false);
    }
  };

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
          return (
            <motion.div
              key={plan._id}
              className="bg-[#181818] p-6 rounded-2xl text-center shadow-lg flex flex-col justify-between"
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
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default PricingPlans;
