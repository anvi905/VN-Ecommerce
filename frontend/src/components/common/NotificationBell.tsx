
"use client";

import { useState } from "react";
import { Bell, X } from "lucide-react";

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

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

        {/* Unread Count */}
        <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500" />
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

        </div>
      )}
    </div>
  );
};

export default NotificationBell;
