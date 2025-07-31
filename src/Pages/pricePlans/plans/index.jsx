import React, { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FaCheck } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Button from "../../../Components/common/button";
import { IMAGES } from "../../../Components/constants/assets";
import { ROUTES } from "../../../router/routes";
import LogoutModal from "../../../Components/common/modal/logoutModal";
import { login, logout } from "../../../Store/slices/authSlice";
import { useDispatch } from "react-redux";
import { APIS } from "../../../api/endPoints";
import { getAPI } from "../../../api/services";
import ApiService from "../../../api/planServices";
import { toast } from "react-toastify";

const Plans = ({ title, state }) => {
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const [plans, setPlans] = useState([]);
  const [loadingPlanId, setLoadingPlanId] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const toggleModal = () => setOpenLogoutModal((prev) => !prev);

  const [activeTab, setActiveTab] = useState("monthly");

  const handlePlanSelect = async (plan) => {
    if (!state?.token) {
      toast.info("User not logged in");
      navigate(ROUTES.LOGIN);
      return;
    }

    setLoadingPlanId(plan._id);

    try {
      const response = await ApiService.fetchData({
        url: APIS.BUY_SUBSCRIPTION,
        method: "post",
        data: {
          subscriptionId: plan._id,
        },
        headers: {
          token: `${state.token}`,
        },
      });

      const redirectLink = response?.data?.redirectionLink;

      if (redirectLink) {
        window.location.href = redirectLink;
      } else {
        toast.error("Redirection link not found");
      }
      dispatch(login(state));
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoadingPlanId(null);
    }
  };

  const handleLogout = async () => {
    const res = await getAPI(APIS.LOGOUT);
    if (res?.statusCode === 200) {
      dispatch(logout());
      toggleModal();
      navigate(ROUTES.LOGIN);
    }
  };

  const handleButtonClick = () => {
    toggleModal();
  };

  const handleSkip = () => {
    if (!state?.token) {
      toast.info("User not logged in");
      navigate(ROUTES.LOGIN);
      return;
    }
    dispatch(login(state));
    navigate(ROUTES.PRIVATE_HOME);
  };

  useEffect(() => {
    const getPlans = async () => {
      const response = await getAPI(`${APIS.GET_PLANS}?type=${activeTab}`);
      setPlans(response?.data);
    };
    getPlans();
  }, [activeTab]);

  return (
    <>
      <div className="bg-secondary flex justify-between items-center px-4 py-2 fixed top-0 left-0 w-full z-50 ">
        <div>
          <img src={IMAGES.LOGO} alt="Logo" />
        </div>
        <div className="flex items-center gap-4">
          <Button variant="secondary" onClick={handleSkip}>
            Skip
          </Button>
          <Button variant="secondary" onClick={handleButtonClick}>
            Log Out
          </Button>
        </div>
      </div>

      <section className="bg-black text-white mt-20 py-12 px-6 md:px-16">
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
            return (
              <motion.div
                key={index}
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
                    {/* Static description */}
                    {/* {plan?.description?.map((desc, i) => (
                      <li
                        key={`desc-${i}`}
                        className="flex justify-between items-center px-1"
                      >
                        <span className="w-3/4">{desc}</span>
                        {isFree && desc === "FREE" ? (
                          <FaCheck className="text-green-500 text-lg" />
                        ) : (
                          <RxCross2 className="text-red-500 text-lg" />
                        )}
                      </li>
                    ))} */}

                    {/* Boolean-based features */}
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

                    {/* Always true data shown with check icon */}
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
                  onClick={() => handlePlanSelect(plan)}
                  disabled={loadingPlanId === plan._id}
                >
                  {/* {plan.name === "free"
                    ? "Start Free Trial"
                    : "Proceed to Payment"} */}
                  {loadingPlanId === plan._id
                    ? "Processing..."
                    : plan.name === "free"
                    ? "Start Free Trial"
                    : "Proceed to Payment"}
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Logout Modal */}
        <LogoutModal
          openLogoutModal={openLogoutModal}
          toggleModal={toggleModal}
          handleLogout={handleLogout}
        />
      </section>
    </>
  );
};

export default Plans;
