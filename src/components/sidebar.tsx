"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppState } from "@/context/app-state";
import styles from "./sidebar.module.css";
import {
  Home,
  BookOpen,
  Users,
  MessageSquare,
  LayoutDashboard,
  Settings,
  LogOut,
  FolderKanban,
  FileQuestion,
  Award
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole, showToast, showConfirm } = useAppState();

  const handleLogout = () => {
    showConfirm(
      "Confirm Logout",
      "Are you sure you want to log out of ServiceLearn?",
      () => {
        showToast("Logged out successfully (Simulated)", "info");
      }
    );
  };

  // Student Navigation Items
  const studentNavItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Courses", href: "/courses", icon: BookOpen },
    { label: "Tutors", href: "#tutors", icon: Users },
    { label: "Testimonials", href: "#testimonials", icon: Award },
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard }, // Switch view helper
    { label: "My Enrollments", href: "#enrollments", icon: FolderKanban },
    { label: "Inquiries", href: "/admin/inquiries", icon: FileQuestion }, // Shortcut to manage
    { label: "Settings", href: "#settings", icon: Settings },
  ];

  // Admin Navigation Items
  const adminNavItems = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Course Management", href: "/admin/courses", icon: FolderKanban },
    { label: "Tutor Management", href: "/admin/tutors", icon: Users },
    { label: "Inquiry Management", href: "/admin/inquiries", icon: MessageSquare },
    { label: "Settings", href: "#settings", icon: Settings },
  ];

  const items = role === "Student" ? studentNavItems : adminNavItems;

  const isActive = (href: string) => {
    if (href.startsWith("#")) return false;
    if (href === "/" && pathname !== "/") return false;
    return pathname.startsWith(href);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoSection}>
        <div className={styles.logoIcon}>S</div>
        <span className={styles.logoText}>ServiceLearn</span>
      </div>

      <nav className={styles.navSection}>
        <div className={styles.navTitle}>{role} Navigation</div>
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          if (item.href.startsWith("#")) {
            return (
              <button
                key={item.label}
                onClick={() => {
                  if (item.href === "#tutors") {
                    setRole(role === "Student" ? "Admin" : "Student");
                    router.push(role === "Student" ? "/admin/tutors" : "/");
                  } else {
                    showToast(`Navigating to ${item.label} (Simulated)`, "info");
                  }
                }}
                className={`${styles.navItem}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`${styles.navItem} ${active ? styles.navItemActive : ""}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.logoutSection}>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
