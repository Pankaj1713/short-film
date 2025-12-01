import React from "react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: "/images/icons/shortFilm.png",
    title: "New Short Films Every Day",
    description:
      "Discover something fresh daily. Our carefully curated library includes award-winning dramas, powerful documentaries, groundbreaking animations, and more. Unlimited viewing, anytime you want.",
  },
  {
    icon: "/images/icons/filmmakers.png",
    title: "Empower Independent Filmmakers",
    description:
      "Your subscription directly supports the creators. We reinvest 70% of our revenue into the hands of filmmakers — giving voice to bold ideas and emerging talent from around the world.",
  },
  {
    icon: "/images/icons/lovers.png",
    title: "Connect Through Film",
    description:
      "The Short Film Show is more than a platform,  it’s a growing community of film lovers. Share your favourite titles, spark conversations, and connect with others who are passionate about storytelling.",
  },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const ReasonsToJoin = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="bg-black text-white py-12 px-4 md:px-16"
    >
      <motion.h2
        variants={itemVariants}
        className="text-3xl md:text-5xl font-bold text-center uppercase font-bebas"
      >
        More Reasons to Join the Short Film Show
      </motion.h2>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10"
      >
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-[#1E1E1E] p-6 rounded-xl text-center shadow-lg"
          >
            <img
              src={reason.icon}
              alt={reason.title}
              className="mx-auto w-14 h-14"
            />
            <div className="text-2xl font-semibold mt-4">{reason.title}</div>
            <p className="text-paragraphColor mt-2">{reason.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default ReasonsToJoin;
