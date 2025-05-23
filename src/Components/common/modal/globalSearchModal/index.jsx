// import React from "react";
// import {
//   Dialog,
//   DialogHeader,
//   DialogBody,
//   Input,
// } from "@material-tailwind/react";
// import { motion } from "framer-motion";

// const modalVariants = {
//   hidden: { opacity: 0, scale: 0.9 },
//   visible: { opacity: 1, scale: 1 },
//   exit: { opacity: 0, scale: 0.9 },
// };

// const GlobalSearchModal = ({ isOpen, onClose }) => {
//   return (
//     <Dialog
//       open={isOpen}
//       handler={onClose}
//       size="md"
//       className="bg-[#121212] text-white rounded-lg"
//     >
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         exit="exit"
//         variants={modalVariants}
//         transition={{ duration: 0.25 }}
//         className="relative"
//       >
//         <DialogHeader className="text-lg text-white pb-0">Search</DialogHeader>

//         <DialogBody className="pb-6">
//           <Input
//             variant="outlined"
//             label="Search movies, shows, creators..."
//             color="white"
//             className="text-white"
//             crossOrigin={undefined}
//           />
//         </DialogBody>
//       </motion.div>
//     </Dialog>
//   );
// };

// export default GlobalSearchModal;
import React, { useState } from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  Input,
  Typography,
} from "@material-tailwind/react";
import { motion } from "framer-motion";
import { FaClock, FaTimes } from "react-icons/fa";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

const GlobalSearchModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [history, setHistory] = useState([
    "Interstellar",
    "Breaking Bad",
    "Christopher Nolan",
    "The Matrix",
    "Oppenheimer",
  ]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    console.log("Searching for:", term);
  };

  const removeHistoryItem = (itemToRemove) => {
    setHistory((prev) => prev.filter((item) => item !== itemToRemove));
  };

  return (
    <Dialog
      open={isOpen}
      handler={onClose}
      size="md"
      className="bg-[#121212] text-white rounded-lg"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={modalVariants}
        transition={{ duration: 0.25 }}
        className="relative"
      >
        <DialogHeader className="text-lg text-white pb-0">Search</DialogHeader>

        <DialogBody className="pb-6 space-y-4">
          <Input
            variant="outlined"
            label="Search movies, shows, creators..."
            color="white"
            className="text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            crossOrigin={undefined}
          />

          {/* Search History */}
          <div>
            <Typography className="text-sm text-gray-400 mb-2">
              Recent Searches
            </Typography>
            <ul className="space-y-2">
              {history.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between group text-white"
                >
                  <div
                    onClick={() => handleSearch(item)}
                    className="flex items-center gap-2 cursor-pointer hover:text-primary transition"
                  >
                    <FaClock className="text-gray-400" size={14} />
                    <span>{item}</span>
                  </div>
                  <button
                    onClick={() => removeHistoryItem(item)}
                    className="text-gray-500 hover:text-red-500"
                  >
                    <FaTimes size={12} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </DialogBody>
      </motion.div>
    </Dialog>
  );
};

export default GlobalSearchModal;
