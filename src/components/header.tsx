"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAppState } from "@/context/app-state";
import { useRouter } from "next/navigation";
import styles from "./header.module.css";
import { Search, Bell } from "lucide-react";

export default function Header() {
  const { role, setRole, notifications, markNotificationsAsRead } = useAppState();
  const router = useRouter();
  const [showNotif, setShowNotif] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleRoleToggle = (targetRole: "Student" | "Admin") => {
    setRole(targetRole);
    if (targetRole === "Admin") {
      router.push("/admin/dashboard");
    } else {
      router.push("/");
    }
  };

  const handleBellClick = () => {
    setShowNotif(!showNotif);
    if (!showNotif) {
      markNotificationsAsRead();
    }
  };

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotif(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className={styles.header}>
      {/* Search Input */}
      <div className={styles.searchBar}>
        <Search size={16} className={styles.searchIcon} color="var(--text-light)" />
        <input
          type="text"
          placeholder="Search courses, topics, tutors..."
          className={styles.searchInput}
        />
      </div>

      {/* Right Controls */}
      <div className={styles.actionsSection}>
        {/* Role Toggle Switcher */}
        <div className={styles.roleSwitcher}>
          <button
            onClick={() => handleRoleToggle("Student")}
            className={`${styles.roleBtn} ${
              role === "Student" ? styles.roleBtnStudentActive : styles.roleBtnStudent
            }`}
          >
            Student
          </button>
          <button
            onClick={() => handleRoleToggle("Admin")}
            className={`${styles.roleBtn} ${
              role === "Admin" ? styles.roleBtnAdminActive : styles.roleBtnAdmin
            }`}
          >
            Admin
          </button>
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }} ref={dropdownRef}>
          <button onClick={handleBellClick} className={styles.notificationBell}>
            <Bell size={20} />
            {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
          </button>

          {showNotif && (
            <div className={styles.notifPanel}>
              <div className={styles.notifHeader}>
                <span>Recent Notifications</span>
                {unreadCount > 0 && (
                  <button onClick={markNotificationsAsRead} className={styles.clearBtn}>
                    Mark all read
                  </button>
                )}
              </div>
              <div className={styles.notifList}>
                {notifications.length === 0 ? (
                  <div className={styles.emptyNotifs}>No notifications yet</div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`${styles.notifItem} ${
                        !notif.read ? styles.notifItemUnread : ""
                      }`}
                    >
                      <span className={styles.notifItemTitle}>{notif.title}</span>
                      <span className={styles.notifItemMsg}>{notif.message}</span>
                      <span className={styles.notifItemTime}>{notif.time}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Widget */}
        <div className={styles.profileWidget}>
          <div className={styles.avatar}>JD</div>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>John Doe</span>
            <span className={styles.profileRole}>{role} Mode</span>
          </div>
        </div>
      </div>
    </header>
  );
}
