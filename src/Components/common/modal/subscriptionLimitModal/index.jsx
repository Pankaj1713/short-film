// "use client";
// import React from "react";
// import {
//   Dialog,
//   DialogHeader,
//   DialogBody,
//   DialogFooter,
// } from "@material-tailwind/react";
// import { useNavigate } from "react-router-dom";
// import { FaPlayCircle } from "react-icons/fa";
// import Button from "../../button";

// const SubscriptionLimitModal = ({ open, onClose }) => {
//   const navigate = useNavigate();

//   const handleGoHome = () => {
//     onClose();
//     navigate("/home");
//   };

//   const handleBuySubscription = () => {
//     onClose();
//     navigate("/subscription");
//   };

//   return (
//     <Dialog
//       open={open}
//       handler={onClose}
//       size="sm"
//       className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl shadow-2xl border border-gray-700"
//     >
//       {/* Gradient Header */}
//       <DialogHeader className="flex items-center gap-3 text-white border-b border-gray-700">
//         <div className="bg-red-500 p-2 rounded-full flex items-center justify-center">
//           <FaPlayCircle className="w-6 h-6 text-white" />
//         </div>
//         <span className="text-xl font-semibold tracking-wide">
//           Subscription Required
//         </span>
//       </DialogHeader>

//       {/* Body */}
//       <DialogBody className="text-gray-300 text-sm leading-relaxed px-5 py-4">
//         <p className="mb-2 text-base font-medium text-white">
//           You’ve reached your free viewing limit.
//         </p>
//         <p className="text-gray-400">
//           Enjoy uninterrupted access to all movies by upgrading your
//           subscription. It only takes a minute!
//         </p>
//       </DialogBody>

//       {/* Footer */}
//       <DialogFooter className="flex flex-col sm:flex-row gap-3 px-5 pb-5">
//         <Button variant="primary" className="w-full" onClick={handleGoHome}>
//           {" "}
//           Go to Home
//         </Button>
//         <Button
//           variant="secondary"
//           onClick={handleBuySubscription}
//           className="w-full"
//         >
//           Buy Subscription
//         </Button>
//       </DialogFooter>
//     </Dialog>
//   );
// };

// export default SubscriptionLimitModal;
"use client";
import React from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";
import { FaPlayCircle } from "react-icons/fa";
import Button from "../../button";

const SubscriptionLimitModal = ({ open, onClose }) => {
  const navigate = useNavigate();

  const handleUpgrade = () => {
    onClose();
    navigate("/upgrade-plan");
  };

  const handleNotNow = () => {
    onClose();
  };

  const handleRefreshAccess = () => {
    window.location.reload();
  };

  return (
    <Dialog
      open={open}
      handler={onClose}
      size="sm"
      className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl shadow-2xl border border-gray-700"
    >
      {/* Gradient Header */}
      <DialogHeader className="flex items-center gap-3 text-white border-b border-gray-700">
        <div className="bg-red-500 p-2 rounded-full flex items-center justify-center">
          <FaPlayCircle className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-semibold tracking-wide">
          Keep Watching Without Limits
        </span>
      </DialogHeader>

      {/* Body */}
      <DialogBody className="text-gray-300 text-sm leading-relaxed px-5 py-4">
        <p className="mb-2 text-base font-medium text-white">
          You’ve reached your 30-minute monthly limit on a free account.
        </p>
        <p className="text-gray-400 mb-4">Upgrade to the Ad-Free Tier for:</p>
        <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
          <li>Unlimited viewing</li>
          <li>HD/4K where available</li>
          <li>No ads</li>
          <li>Behind-the-scenes content and more</li>
        </ul>
      </DialogBody>

      {/* Footer */}
      <DialogFooter className="flex flex-col sm:flex-row gap-3 px-5 pb-5">
        <Button variant="primary" className="w-full" onClick={handleUpgrade}>
          Upgrade to Ad-Free
        </Button>
        <Button variant="secondary" className="w-full" onClick={handleNotNow}>
          Not now
        </Button>
        <Button
          variant="tertiary"
          className="w-full"
          onClick={handleRefreshAccess}
        >
          Already Ad-Free? Refresh access
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

export default SubscriptionLimitModal;
