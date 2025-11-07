import { motion } from "framer-motion";
import { FiWifiOff } from "react-icons/fi";
import { useEffect, useState } from "react";

export default function OfflineScreen() {
  const [checking, setChecking] = useState(false);

  const handleRetry = () => {
    setChecking(true);
    setTimeout(() => {
      if (navigator.onLine) {
        window.location.reload();
      } else {
        setChecking(false);
      }
    }, 1500);
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-secondary overflow-hidden text-white font-sans px-4">
      {/* Animated glowing orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-primary/20 blur-3xl rounded-full top-[-200px] left-[-200px]"
        animate={{
          x: [0, 80, -50, 0],
          y: [0, -40, 60, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] bg-primary/10 blur-3xl rounded-full bottom-[-150px] right-[-150px]"
        animate={{
          x: [0, -60, 60, 0],
          y: [0, 40, -40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Card container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 bg-[#111] bg-opacity-70 backdrop-blur-md rounded-2xl p-10 text-center shadow-2xl max-w-md w-full"
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="flex justify-center mb-6"
        >
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-primary/10 border border-primary">
            <FiWifiOff className="text-primary text-5xl" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold text-primary mb-3"
        >
          You’re Offline
        </motion.h2>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-paragraphColor text-sm md:text-base mb-8"
        >
          It seems you’ve lost your internet connection. Don’t worry — check
          your connection and try again.
        </motion.p>

        {/* Try Again Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={checking}
          onClick={handleRetry}
          className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
            checking
              ? "bg-primary/60 text-white cursor-not-allowed"
              : "bg-primary hover:bg-opacity-90"
          }`}
        >
          {checking ? "Checking Connection..." : "Try Again"}
        </motion.button>
      </motion.div>
    </div>
  );
}
