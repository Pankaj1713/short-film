import React from "react";
import { FaThumbsUp, FaCommentDots, FaBell, FaTimes } from "react-icons/fa";

const notifications = [
  {
    id: 1,
    type: "like",
    message: "John liked your post",
    time: "2 minutes ago",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    type: "comment",
    message: "Sarah commented on your photo",
    time: "5 minutes ago",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    type: "follow",
    message: "Mark started following you",
    time: "1 hour ago",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    type: "mention",
    message: "Alex mentioned you in a post",
    time: "2 hours ago",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
  },
];

const MakerNotification = () => {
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

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <div className="w-full max-w-2xl mx-auto ">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          Notifications
        </h1>
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={notif.avatar}
                  alt="user avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm text-gray-700">
                    <strong className="font-semibold">{notif.message}</strong>
                  </p>
                  <p className="text-xs text-gray-500">{notif.time}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getNotificationIcon(notif.type)}
                <button className="text-gray-500 hover:text-gray-700">
                  <FaTimes />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MakerNotification;
