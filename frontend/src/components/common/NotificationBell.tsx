
"use client";

import { useEffect, useState } from "react";
import { Bell, X } from "lucide-react";

interface NotificationItem {
  id: string;
  title: string;
  body: string;
  orderId: string;
  createdAt: string;
}

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const [notifications, setNotifications] = useState<
    NotificationItem[]
  >([]);

  useEffect(() => {
    const handleNewNotification = (event: Event) => {
      const customEvent = event as CustomEvent<NotificationItem>;

      const newNotification = customEvent.detail;

      console.log("NotificationBell received:", newNotification);

      setNotifications((previous) => [
        newNotification,
        ...previous,
      ]);
    };

    window.addEventListener(
      "new-fcm-notification",
      handleNewNotification
    );

    return () => {
      window.removeEventListener(
        "new-fcm-notification",
        handleNewNotification
      );
    };
  }, []);

  return (
    <div className="relative">
      {/* Notification Button */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="Toggle notifications"
        aria-expanded={isOpen}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100 hover:text-blue-700"
      >
        <Bell size={22} />

        {notifications.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-xs font-semibold text-white">
            {notifications.length}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-12 z-50 w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">

          <div className="flex items-center justify-between border-b px-4 py-4">
            <h3 className="font-semibold text-gray-900">
              Notifications
            </h3>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close notifications"
              className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
            >
              <X size={18} />
            </button>
          </div>

          {notifications.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <Bell size={22} className="text-gray-400" />
              </div>

              <p className="mt-3 font-medium text-gray-700">
                No notifications yet
              </p>

              <p className="mt-1 text-sm text-gray-500">
                You will see your updates here.
              </p>
            </div>
          ) : (
            <div className="max-h-96 overflow-y-auto">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="border-b px-4 py-4 last:border-b-0 hover:bg-gray-50"
                >
                  <p className="font-semibold text-gray-800">
                    {notification.title}
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    {notification.body}
                  </p>

                  {notification.orderId && (
                    <p className="mt-2 text-xs text-gray-500">
                      Order ID: {notification.orderId}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-gray-400">
                    {notification.createdAt}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
