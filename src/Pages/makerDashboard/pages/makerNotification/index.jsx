import React, { useEffect, useState, useRef, useCallback } from "react";
import { FaThumbsUp, FaCommentDots, FaBell, FaTimes } from "react-icons/fa";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { formatShortTime } from "../../../../Utils/utils";
import { motion } from "framer-motion";
import { FaBellSlash } from "react-icons/fa";

const MakerNotification = () => {
  const [notifications, setNotifications] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [limit] = useState(10);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const observer = useRef();

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(0);
      setNotifications([]);
      setHasMore(true);
    }, 500);

    return () => clearTimeout(timeout);
  }, [search]);

  const lastNotificationRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  const getNotificationIcon = (type) => {
    switch (type) {
      case "like":
        return <FaThumbsUp className="text-blue-500" />;
      case "comment":
        return <FaCommentDots className="text-green-500" />;
      case "follow":
        return <FaBell className="text-yellow-500" />;
      case "mention":
        return <FaCommentDots className="text-red-500" />;
      default:
        return <FaBell className="text-gray-500" />;
    }
  };

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await getAPI(APIS.NOTIFICATION, {
        search: debouncedSearch,
        page,
        limit,
      });

      const newData = response?.data?.data || [];

      setNotifications((prev) =>
        page === 0 ? newData : [...prev, ...newData]
      );

      setHasMore(newData.length === limit);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, [debouncedSearch, page]);

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          Notifications
        </h1>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search notifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4 w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none border border-borderColor"
        />

        {/* Notification List */}
        <div className="space-y-4">
          {notifications.length === 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center text-center py-20 bg-bgGray rounded-2xl shadow-md border border-borderColor"
            >
              <FaBellSlash className="text-6xl text-primary mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-2">
                No Notifications Yet
              </h3>
              <p className="text-paragraphColor max-w-md mb-6 text-sm md:text-base">
                You're all caught up! We'll notify you when there’s something
                new.
              </p>
            </motion.div>
          )}

          {notifications.map((notif, index) => {
            const isLast = index === notifications.length - 1;
            return (
              <div
                ref={isLast ? lastNotificationRef : null}
                key={notif._id || notif.id}
                className="flex items-center justify-between p-4 bg-bgGray rounded-lg shadow-md hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={notif.to.image || "/images/profileImage.png"}
                    alt="user avatar"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm text-gray-700">
                      <strong className="font-semibold">{notif.message}</strong>
                    </p>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {formatShortTime(notif.createdAt)}
                </div>
              </div>
            );
          })}

          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 bg-gray-200 rounded-lg animate-pulse"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full" />

                  <div className="flex flex-col space-y-2">
                    <div className="w-48 h-4 bg-gray-300 rounded" />
                    <div className="w-32 h-3 bg-gray-300 rounded" />
                  </div>
                </div>

                <div className="w-10 h-3 bg-gray-300 rounded" />
              </div>
            ))}
        </div>

        {!hasMore && !loading && notifications.length > 0 && (
          <p className="text-center text-gray-500 mt-4">
            No more notifications
          </p>
        )}
      </div>
    </div>
  );
};

export default MakerNotification;
