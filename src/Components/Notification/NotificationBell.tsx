import React, { useState, useEffect, useRef } from "react";
import { IoNotificationsOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import {
  API_GET_NOTIFICATIONS,
  API_MARK_AS_READ,
} from "../../Service/NotificationAPI";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/vi"; // Tiếng Việt
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(relativeTime);
dayjs.locale("vi"); // Cấu hình tiếng Việt
dayjs.extend(utc);
dayjs.extend(timezone);

interface Notification {
  Id: number;
  Title: string;
  Message: string;
  Date: string;
  IsRead: boolean;
  Url: string;
  Type: string;
  UserId: number;
}

const NotificationBell: React.FC<{ userId: number }> = ({ userId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 🟢 Gọi API lấy danh sách thông báo khi component load
  useEffect(() => {
    if (userId) {
      API_GET_NOTIFICATIONS<Notification[]>(userId)
        .then((data) => setNotifications(data))
        .catch((error) =>
          console.error("Lỗi khi lấy thông báo:", error.message)
        );
    }
  }, [userId]);

  // 🟢 Ẩn thông báo khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 🟢 Xử lý khi click vào một thông báo
  const handleMarkAsRead =
    (id: number, url: string) =>
    async (event: React.MouseEvent<HTMLLIElement>) => {
      event.stopPropagation(); // Ngăn sự kiện lan truyền (nếu cần)

      try {
        await API_MARK_AS_READ(id); // Gọi API đánh dấu đã đọc

        setNotifications((prev) =>
          prev.map((noti) =>
            noti.Id === id ? { ...noti, IsRead: true } : noti
          )
        );

        navigate(url); // Chuyển hướng
      } catch (error) {
        console.error("Lỗi khi đánh dấu thông báo đã đọc:", error);
      }
    };

  // 🟢 Xử lý đánh dấu tất cả đã đọc
  const handleMarkAllAsRead = async () => {
    try {
      // Lấy danh sách thông báo chưa đọc
      const unreadNotifications = notifications.filter((noti) => !noti.IsRead);

      // Gọi API đánh dấu từng thông báo là đã đọc (có thể thay bằng API đánh dấu tất cả nếu có)
      await Promise.all(
        unreadNotifications.map((noti) => API_MARK_AS_READ(noti.Id))
      );

      // Cập nhật state để tất cả thông báo đều được đánh dấu là đã đọc
      setNotifications((prev) =>
        prev.map((noti) => ({ ...noti, IsRead: true }))
      );

      console.log("Tất cả thông báo đã được đánh dấu là đã đọc.");
    } catch (error) {
      console.error("Lỗi khi đánh dấu tất cả thông báo:", error);
    }
  };

  const sortedNotifications = [...notifications].sort((a, b) => {
    if (!a.IsRead && b.IsRead) return -1; // Ưu tiên thông báo chưa đọc
    if (a.IsRead && !b.IsRead) return 1;
    return new Date(b.Date).getTime() - new Date(a.Date).getTime(); // Sắp xếp theo thời gian giảm dần
  });

  return (
    <div className="relative" ref={dropdownRef}>
      {/* 🔔 Icon thông báo */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
      >
        <IoNotificationsOutline className="w-7 h-7 text-gray-700" />
        {notifications.some((n) => !n.IsRead) && (
          <span className="absolute top-1 right-1 bg-red-500 w-3 h-3 rounded-full"></span>
        )}
      </button>

      {/* 📌 Danh sách thông báo */}
      {isOpen && (
        <div className="absolute right-[-120px] sm:right-0 mt-2  w-60 xs:w-80 bg-white border rounded-lg shadow-lg z-50">
          <div className="p-2 flex justify-between items-center border-b">
            <span className="text-gray-800 font-semibold">Thông báo</span>
            <button
              onClick={handleMarkAllAsRead}
              className="text-blue-500 text-sm hover:underline"
            >
              Đánh dấu tất cả là đã đọc
            </button>
          </div>
          <ul className="max-h-64 overflow-y-auto space-y-2 p-2">
            {sortedNotifications.length === 0 ? (
              <li className="p-3 text-center text-gray-500">
                Không có thông báo
              </li>
            ) : (
              sortedNotifications.map((noti) => (
                <li
                  key={noti.Id}
                  onClick={handleMarkAsRead(noti.Id, noti.Url)}
                  className={`p-3 items-start justify-between gap-3 rounded-lg relative ${
                    noti.IsRead
                      ? "bg-gray-100 text-gray-500"
                      : "bg-white font-bold"
                  } hover:bg-gray-200 transition`}
                >
                  {/* Chấm đỏ chỉ hiển thị nếu thông báo chưa đọc */}
                  {!noti.IsRead && (
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                  )}

                  <div className="flex-1">
                    <div>{noti.Title}</div>
                    <p className="text-sm">{noti.Message}</p>
                  </div>
                  <p className="text-xs text-gray-400 mr-6">
                    {dayjs(noti.Date).fromNow()}
                  </p>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
