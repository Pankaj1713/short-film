import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  Input,
  Typography,
} from "@material-tailwind/react";
import { motion } from "framer-motion";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { useDispatch, useSelector } from "react-redux";
import {
  addSearchHistory,
  removeSearchHistory,
} from "../../../../Store/slices/authSlice";
import { useNavigate } from "react-router-dom";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

const GlobalSearchModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearchResultClick = (term) => {
    navigate(`/search?q=${encodeURIComponent(term)}`);
    onClose();
  };

  // const handleInputChange = (e) => {
  //   const term = e.target.value;
  //   setSearchTerm(term);

  //   // Update URL with search query
  //   navigate(`/search?q=${encodeURIComponent(term)}`, { replace: true });

  //   if (term.trim()) {
  //     dispatch(addSearchHistory(term));
  //   }
  // };

  const handleInputChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.trim()) {
      dispatch(addSearchHistory(term));
    }
  };

  const handleSearchSubmit = () => {
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      onClose();
    }
  };

  const removeHistoryItem = (itemToRemove) => {
    dispatch(removeSearchHistory(itemToRemove));
  };

  useEffect(() => {
    if (!isOpen) {
      setSearchTerm("");
      setSearchResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchTerm.trim() !== "") {
        try {
          const res = await getAPI(`${APIS.SEARCH}?search=${searchTerm}`);
          setSearchResults(res?.data || []);
        } catch (error) {
          console.error("Search API Error:", error);
        }
      }
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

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
            onChange={handleInputChange}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearchSubmit();
            }}
            crossOrigin={undefined}
          />
        </DialogBody>
      </motion.div>
    </Dialog>
  );
};

export default GlobalSearchModal;
