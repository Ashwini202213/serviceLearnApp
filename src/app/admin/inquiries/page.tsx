"use client";

import React, { useState } from "react";
import { useAppState } from "@/context/app-state";
import { useRouter } from "next/navigation";
import styles from "./inquiries.module.css";
import { Search, Reply, Star } from "lucide-react";

export default function AdminInquiries() {
  const router = useRouter();
  const { inquiries, courses } = useAppState();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      inq.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.studentEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || inq.status === statusFilter;
    const matchesCourse = courseFilter === "All" || inq.courseId === courseFilter;

    return matchesSearch && matchesStatus && matchesCourse;
  });

  const handleReplyClick = (id: string) => {
    router.push(`/admin/inquiries/${id}`);
  };

  return (
    <div className={`${styles.container} animate-fade-in`}>
      {/* Header Area */}
      <div>
        <h1 className={styles.headerTitle}>Inquiry Management</h1>
        <p className={styles.headerSub}>Manage student inquiries and responses.</p>
      </div>

      {/* Filter Row */}
      <div className={styles.filterRow}>
        <div className={styles.searchWrapper}>
          <Search size={16} color="var(--text-light)" />
          <input
            type="text"
            placeholder="Search inquiries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.selectGroup}>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.selectInput}
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="In Progress">In Progress</option>
            <option value="Responded">Responded</option>
            <option value="Closed">Closed</option>
          </select>

          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className={styles.selectInput}
          >
            <option value="All">All Courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Inquiries Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInquiries.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "2rem" }}>
                  No inquiries found.
                </td>
              </tr>
            ) : (
              filteredInquiries.map((inq) => (
                <tr key={inq.id}>
                  <td className={styles.studentName}>{inq.studentName}</td>
                  <td>{inq.studentEmail}</td>
                  <td>{inq.courseTitle}</td>
                  <td className={styles.messagePreview} title={inq.message}>
                    {inq.message}
                  </td>
                  <td>
                    <span
                      className={`${styles.statusBadge} ${
                        inq.status === "New"
                          ? styles.statusNew
                          : inq.status === "In Progress"
                          ? styles.statusInProgress
                          : inq.status === "Responded"
                          ? styles.statusResponded
                          : styles.statusClosed
                      }`}
                    >
                      {inq.status}
                    </span>
                  </td>
                  <td className={styles.dateCell}>{inq.date}</td>
                  <td>
                    <button
                      onClick={() => handleReplyClick(inq.id)}
                      className={styles.actionBtn}
                      title="Reply to inquiry"
                    >
                      <Reply size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
