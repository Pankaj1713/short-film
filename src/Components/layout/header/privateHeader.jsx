import React, { useState, useEffect, useRef } from "react";
import { FaSearch, FaBell, FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IMAGES } from "../../constants/assets";
import { ROUTES } from "../../../router/routes";
import LogoutModal from "../../common/modal/logoutModal";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../Store/slices/authSlice";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
} from "@material-tailwind/react";
import GlobalSearchModal from "../../common/modal/globalSearchModal/index.jsx";
import Button from "../../common/button/index.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { getAPI } from "../../../api/services.js";
import { APIS } from "../../../api/endPoints.js";

const PrivateHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const [openSearchModal, setOpenSearchModal] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [previousPath, setPreviousPath] = useState(null);
  const [notificationsCount, setNotificationsCount] = useState([]);
  const searchContainerRef = useRef(null);

  const toggleModal = () => setOpenLogoutModal((prev) => !prev);
  const navigate = useNavigate();
  const inputRef = useRef();

  const dispatch = useDispatch();
  const profileImage = useSelector((state) => state.auth.user?.image);
  const location = useLocation();
  const currentPath = location.pathname;

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const userType = useSelector((state) => state.auth.user.userType);

  const handleSwitch = () => {
    navigate(ROUTES.MOVIE_SUBMISSION);
  };

  useEffect(() => {
    if (showSearchInput) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [showSearchInput]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showSearchInput &&
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setShowSearchInput(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showSearchInput]);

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

  const handleNavigation = (path) => {
    setTimeout(() => {
      navigate(path);
    }, 200);
    setMenuOpen(false);
  };

  const handleSearchClick = () => {
    setShowSearchInput(true);
  };

  // const handleInputChange = (e) => {
  //   const term = e.target.value;
  //   setSearchTerm(term);
  //   navigate(`/search?q=${encodeURIComponent(term)}`, { replace: true });
  // };

  const handleInputChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.trim()) {
      if (!previousPath) setPreviousPath(location.pathname);
      navigate(`/search?q=${encodeURIComponent(term)}`, { replace: true });
    }
  };

  const handleCloseSearch = () => {
    setSearchTerm("");
    navigate(previousPath || "/home", { replace: true });
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await getAPI(APIS.NOTIFICATION);

      const newData = response?.data?.notificationCount || [];

      setNotificationsCount(newData);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 px-4 py-4 text-white transition-all duration-300 ${
        isScrolled || menuOpen ? "bg-secondary shadow-md" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        <img
          src={IMAGES.LOGO}
          alt="Logo"
          onClick={() => navigate(ROUTES.PRIVATE_HOME)}
          className="h-10 md:h-16 cursor-pointer"
        />

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6 text-white">
          <Button variant="primary" onClick={handleSwitch}>
            Upload a Short Film
          </Button>
          <Link to={ROUTES.SHORT_FILMS} className="hover:text-primary">
            <span
              className={`font-medium transition-colors duration-200 border-b ${
                currentPath === ROUTES.SHORT_FILMS
                  ? "border-white"
                  : "border-transparent hover:text-primary"
              }`}
            >
              Explore Films
            </span>
          </Link>
          <Link to={ROUTES.CATEGORIES} className="hover:text-primary">
            <span
              className={`font-medium transition-colors duration-200 border-b ${
                currentPath === ROUTES.CATEGORIES
                  ? "border-white"
                  : "border-transparent hover:text-primary"
              }`}
            >
              Browse by Genre
            </span>
          </Link>

          {/* DESKTOP SEARCH */}
          <div
            className="hidden md:flex items-center h-10"
            ref={searchContainerRef}
          >
            <AnimatePresence mode="wait">
              {showSearchInput ? (
                <motion.div
                  key="desktop-search"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 300, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="relative overflow-hidden"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search movies, shows, creators..."
                    value={searchTerm}
                    onChange={handleInputChange}
                    className="w-full text-white bg-transparent border border-gray-500 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-400"
                  />
                  <FaTimes
                    onClick={handleCloseSearch}
                    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-white hover:text-red-500"
                    size={16}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="search-icon"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center"
                >
                  <FaSearch
                    onClick={handleSearchClick}
                    className="cursor-pointer hover:text-primary"
                    size={18}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* <FaBell
            className="cursor-pointer hover:text-primary"
            onClick={() => navigate(ROUTES.NOTIFICATION)}
          /> */}
          <div
            className="relative cursor-pointer"
            onClick={() => navigate(ROUTES.NOTIFICATION)}
          >
            <FaBell className="hover:text-primary" size={18} />
            {notificationsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                {notificationsCount > 9 ? "9+" : notificationsCount}
              </span>
            )}
          </div>

          {/* Profile Dropdown */}
          <Menu placement="bottom-end">
            <MenuHandler>
              <Avatar
                src={profileImage || "/images/profileImage.png"}
                alt="User"
                size="sm"
                className="border border-gray-300 cursor-pointer"
              />
            </MenuHandler>
            <MenuList className="z-[9999]">
              {userType !== "user" && (
                <MenuItem
                  onClick={() => handleNavigation(ROUTES.ADMIN_DASHBOARD)}
                >
                  Dashboard
                </MenuItem>
              )}

              <MenuItem
                onClick={() => handleNavigation(ROUTES.FAVOURITE_MOVIES)}
              >
                Favourite Films
              </MenuItem>

              <MenuItem onClick={() => handleNavigation(ROUTES.EDIT_PROFILE)}>
                Edit Profile
              </MenuItem>

              <MenuItem
                onClick={() => handleNavigation(ROUTES.CHANGE_PASSWORD)}
              >
                Change Password
              </MenuItem>

              <MenuItem onClick={() => handleNavigation(ROUTES.SUBSCRIPTION)}>
                Subscription Payments
              </MenuItem>

              <MenuItem onClick={() => handleNavigation(ROUTES.CONTACT_US)}>
                Contact Us
              </MenuItem>

              <MenuItem
                className="text-red-500 hover:text-red-700"
                onClick={handleButtonClick}
              >
                Logout
              </MenuItem>
            </MenuList>
          </Menu>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden text-white">
          {menuOpen ? (
            <FaTimes
              size={22}
              onClick={toggleMenu}
              className="cursor-pointer"
            />
          ) : (
            <div className="flex items-center gap-4">
              <FaSearch
                className="cursor-pointer hover:text-primary"
                onClick={() => setOpenSearchModal(true)}
              />
              <FaBars
                size={22}
                onClick={toggleMenu}
                className="cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="overflow-hidden md:hidden text-white mt-2">
          <div className="flex flex-col space-y-4 py-4 bg-secondary rounded-md px-4 w-full">
            <Link
              to={ROUTES.SHORT_FILMS}
              className="hover:text-primary"
              onClick={toggleMenu}
            >
              Explore Films
            </Link>
            <Link
              to={ROUTES.CATEGORIES}
              className="hover:text-primary"
              onClick={toggleMenu}
            >
              Browse by Genre
            </Link>
            <Button variant="primary" onClick={handleSwitch}>
              Upload a Short Film
            </Button>
            <div className="flex items-center space-x-4">
              {/* <FaBell
                className="cursor-pointer hover:text-primary"
                onClick={() => navigate(ROUTES.NOTIFICATION)}
              /> */}
              <div
                className="relative cursor-pointer"
                onClick={() => navigate(ROUTES.NOTIFICATION)}
              >
                <FaBell className="hover:text-primary" size={18} />
                {notificationsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                    {notificationsCount > 9 ? "9+" : notificationsCount}
                  </span>
                )}
              </div>

              <img
                src={profileImage || "/images/profileImage.png"}
                alt="User"
                className="h-8 w-8 rounded-full border border-gray-300"
              />
            </div>

            {/* Profile Options in Mobile */}
            <div className="flex flex-col text-white space-y-2 pt-4 border-t border-gray-500">
              {userType !== "user" && (
                <span
                  className="cursor-pointer hover:text-primary"
                  onClick={() => handleNavigation(ROUTES.ADMIN_DASHBOARD)}
                >
                  Dashboard
                </span>
              )}

              <span
                className="cursor-pointer hover:text-primary"
                onClick={() => handleNavigation(ROUTES.FAVOURITE_MOVIES)}
              >
                Favourite Films
              </span>
              <span
                className="cursor-pointer hover:text-primary"
                onClick={() => {
                  navigate(ROUTES.EDIT_PROFILE);
                  toggleMenu();
                }}
              >
                Edit Profile
              </span>
              <span
                className="cursor-pointer hover:text-primary"
                onClick={() => {
                  navigate(ROUTES.CHANGE_PASSWORD);
                  toggleMenu();
                }}
              >
                Change Password
              </span>
              <span
                className="cursor-pointer hover:text-primary"
                onClick={() => {
                  navigate(ROUTES.SUBSCRIPTION);
                  toggleMenu();
                }}
              >
                Subscription
              </span>
              <span
                className="cursor-pointer hover:text-primary"
                onClick={() => {
                  navigate(ROUTES.CONTACT_US);
                  toggleMenu();
                }}
              >
                Contact Us
              </span>
              <span
                className="cursor-pointer text-red-500 hover:text-red-400"
                onClick={() => {
                  toggleMenu();
                  handleButtonClick();
                }}
              >
                Logout
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={openSearchModal}
        onClose={() => setOpenSearchModal(false)}
      />

      {/* Logout Modal */}
      <LogoutModal
        openLogoutModal={openLogoutModal}
        toggleModal={toggleModal}
        handleLogout={handleLogout}
      />
    </div>
  );
};

export default PrivateHeader;
