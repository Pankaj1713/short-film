import React, { useState, useEffect } from "react";
import { FaSearch, FaBell, FaBars, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { IMAGES } from "../../constants/assets";
import { ROUTES } from "../../../router/routes";
import LogoutModal from "../../common/modal/logoutModal";
import { useDispatch, useSelector } from "react-redux";
import { logout, switchViewMode } from "../../../Store/slices/authSlice";
import { useLocation } from "react-router-dom";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
} from "@material-tailwind/react";
import GlobalSearchModal from "../../common/modal/globalSearchModal";
import Button from "../../common/button";
import { getAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";

const MakerHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const [openSearchModal, setOpenSearchModal] = useState(false);

  const toggleModal = () => setOpenLogoutModal((prev) => !prev);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const currentPath = location.pathname;

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const viewMode = useSelector((state) => state.auth.viewMode);

  const profileImage = useSelector((state) => state.auth.user?.image);
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
  
  // Debug: Log user data to see what's available
  console.log("MakerHeader - User data:", user);
  console.log("MakerHeader - Profile image:", profileImage);
  console.log("MakerHeader - Token:", token);
  
  // Don't render if user is not authenticated
  if (!token || !user) {
    return null;
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    toggleModal();
  };

  const confirmLogout = async () => {
    const res = await getAPI(APIS.LOGOUT);
    if (res?.statusCode === 200) {
      dispatch(logout());
      toggleModal();
      navigate(ROUTES.LOGIN);
    }
  };

  const handleMenuClick = () => {
    setMenuOpen(false);
  };

  const handleSwitch = () => {
    // const newMode = viewMode === "user" ? "filmmaker" : "user";
    // dispatch(switchViewMode(newMode));
    // navigate(newMode === "user" ? ROUTES.PRIVATE_HOME : ROUTES.ADMIN_DASHBOARD);
    navigate(ROUTES.PRIVATE_HOME);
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

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 px-4 py-3 text-white transition-all duration-300 ${
        isScrolled || menuOpen ? "bg-secondary shadow-md" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        <img
          src={IMAGES.LOGO}
          alt="Logo"
          onClick={handleSwitch}
          className="h-10 md:h-16 cursor-pointer"
        />

        <div className="hidden md:flex items-center space-x-6 text-white">
          {/* <Link to={ROUTES.ADMIN_DASHBOARD}>
            <span
              className={`font-medium transition-colors duration-200 ${
                currentPath === ROUTES.ADMIN_DASHBOARD
                  ? "border-white"
                  : "border-transparent hover:text-primary"
              }`}
            >
              Explore Dashboard
            </span>
          </Link> */}
          <Button variant="primary" onClick={handleSwitch}>
            Explore Films
          </Button>

          {/* <Link to={ROUTES.PUBLISHED_MOVIES}>
            <span
              className={`font-medium transition-colors duration-200 border-b ${
                currentPath === ROUTES.PUBLISHED_MOVIES
                  ? "border-white"
                  : "border-transparent hover:text-primary"
              }`}
            >
              Movies
            </span>
          </Link> */}

          {/* <Link to={ROUTES.EARNINGS}>
            <span
              className={`font-medium transition-colors duration-200 border-b ${
                currentPath === ROUTES.EARNINGS
                  ? "border-white"
                  : "border-transparent hover:text-primary"
              }`}
            >
              Earnings
            </span>
          </Link> */}

          <FaSearch
            className="cursor-pointer hover:text-primary"
            onClick={() => setOpenSearchModal(true)}
          />
          <FaBell
            className="cursor-pointer hover:text-primary"
            onClick={() => navigate(ROUTES.MAKER_NOTIFICATION)}
          />

          <Menu placement="bottom-end">
            <MenuHandler>
              <Avatar
                src={profileImage || user?.image || "/images/profileImage.png"}
                alt={user?.name || "User"}
                size="sm"
                className="border border-gray-300 cursor-pointer"
              />
            </MenuHandler>
            <MenuList className="z-[9999]">
              {/* <MenuItem
                onClick={() => {
                  navigate(ROUTES.ADMIN_DASHBOARD);
                  handleMenuClick();
                }}
              >
                Dashboard
              </MenuItem> */}
              {/* <Link to={ROUTES.ADMIN_DASHBOARD}>
                <span
                  className={`font-medium transition-colors duration-200 ${
                    currentPath === ROUTES.ADMIN_DASHBOARD
                      ? "border-white"
                      : "border-transparent hover:text-primary"
                  }`}
                >
                  Explore Dashboard
                </span>
              </Link> */}
              <MenuItem onClick={() => navigate(ROUTES.ADMIN_DASHBOARD)}>
                Explore Dashboard
              </MenuItem>
              <MenuItem onClick={() => navigate(ROUTES.MAKER_PROFILE)}>
                Edit Profile
              </MenuItem>
              <MenuItem onClick={() => navigate(ROUTES.MAKER_PASSWORD)}>
                Change Password
              </MenuItem>
              <MenuItem onClick={() => navigate(ROUTES.BANK_DETAILS)}>
                Account Details
              </MenuItem>
              <MenuItem
                className="text-red-500 hover:text-red-700"
                onClick={handleLogout}
              >
                Logout
              </MenuItem>
            </MenuList>
          </Menu>
        </div>

        <div className="md:hidden text-white">
          {menuOpen ? (
            <FaTimes
              size={22}
              onClick={toggleMenu}
              className="cursor-pointer"
            />
          ) : (
            <FaBars size={22} onClick={toggleMenu} className="cursor-pointer" />
          )}
        </div>
      </div>

      <div
        className={`md:hidden text-white mt-2 transition-all duration-300 ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="flex flex-col space-y-4 py-4 bg-secondary rounded-md px-4 w-full">
          {/* <Link
            to={ROUTES.PUBLISHED_MOVIES}
            className={`hover:text-primary border-b w-fit ${
              currentPath === ROUTES.PUBLISHED_MOVIES
                ? "border-white"
                : "border-transparent"
            }`}
            onClick={() => {
              navigate(ROUTES.PUBLISHED_MOVIES);
              handleMenuClick();
            }}
          >
            Movies
          </Link> */}
          {/* <Link
            to={ROUTES.EARNINGS}
            className={`hover:text-primary border-b w-fit ${
              currentPath === ROUTES.EARNINGS
                ? "border-white"
                : "border-transparent"
            }`}
            onClick={() => {
              navigate(ROUTES.EARNINGS);
              handleMenuClick();
            }}
          >
            Earnings
          </Link> */}
          <Button variant="primary" onClick={handleSwitch}>
            Explore Films
          </Button>
          <div className="flex items-center space-x-4">
            <FaSearch
              className="cursor-pointer hover:text-primary"
              onClick={() => setOpenSearchModal(true)}
            />
            <FaBell
              className="cursor-pointer hover:text-primary"
              onClick={() => navigate(ROUTES.MAKER_NOTIFICATION)}
            />
            <img
              src={profileImage || user?.image || "/images/profileImage.png"}
              alt={user?.name || "User"}
              className="h-8 w-8 rounded-full border border-gray-300"
            />
          </div>

          <div className="flex flex-col text-white space-y-2 pt-4 border-t border-gray-500">
            <Link
              to={ROUTES.ADMIN_DASHBOARD}
              className={`hover:text-primary border-b w-fit ${
                currentPath === ROUTES.ADMIN_DASHBOARD
                  ? "border-white"
                  : "border-transparent"
              }`}
              onClick={() => {
                navigate(ROUTES.ADMIN_DASHBOARD);
                handleMenuClick();
              }}
            >
              Explore Dashboard
            </Link>
            <span
              className="cursor-pointer hover:text-primary"
              onClick={() => {
                navigate(ROUTES.MAKER_PROFILE);
                handleMenuClick();
              }}
            >
              Edit Profile
            </span>
            <span
              className="cursor-pointer hover:text-primary"
              onClick={() => {
                navigate(ROUTES.MAKER_PASSWORD);
                handleMenuClick();
              }}
            >
              Change Password
            </span>
            <span
              className="cursor-pointer text-red-500 hover:text-red-400"
              onClick={() => {
                handleLogout();
                handleMenuClick();
              }}
            >
              Logout
            </span>
          </div>
        </div>
      </div>

      <GlobalSearchModal
        isOpen={openSearchModal}
        onClose={() => setOpenSearchModal(false)}
      />

      <LogoutModal
        openLogoutModal={openLogoutModal}
        toggleModal={toggleModal}
        handleLogout={confirmLogout}
      />
    </div>
  );
};

export default MakerHeader;
