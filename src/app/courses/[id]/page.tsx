"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAppState } from "@/context/app-state";
import styles from "./details.module.css";
import {
  ArrowLeft,
  Star,
  Clock,
  BookOpen,
  HelpCircle,
  Award,
  Video,
  Download,
  Users,
  Compass,
  FileCheck2
} from "lucide-react";

type TabName = "overview" | "curriculum" | "instructor" | "reviews";

export default function CourseDetails() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { courses, tutors, metrics, showToast } = useAppState();
  
  const [activeTab, setActiveTab] = useState<TabName>("overview");

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div style={{ textAlign: "center", padding: "4rem" }}>
        <h2>Course Not Found</h2>
        <p style={{ margin: "1rem 0", color: "var(--text-muted)" }}>
          The course you are looking for does not exist or has been deleted.
        </p>
        <Link href="/courses" className={styles.backBtn}>
          <ArrowLeft size={16} /> Back to Courses
        </Link>
      </div>
    );
  }

  // Get tutor based on category or name matching
  const tutor = tutors.find(t => t.specialization.toLowerCase().includes(course.category.toLowerCase())) || tutors[0];

  const handleEnroll = () => {
    showToast(`Successfully enrolled in "${course.title}"!`, "success");
  };

  const handleAddToCart = () => {
    showToast(`Added "${course.title}" to cart!`, "success");
  };

  return (
    <div className="animate-fade-in">
      {/* Back button */}
      <button onClick={() => router.push("/courses")} className={styles.backBtn}>
        <ArrowLeft size={16} />
        <span>Back to Courses</span>
      </button>

      {/* Main Grid Layout */}
      <div className={styles.layout}>
        {/* Main Column */}
        <div className={styles.mainCol}>
          {/* Header Card */}
          <div className={styles.detailsHeader}>
            <div className={styles.logoArea}>
              <div className={styles.logoBox}>servicenow</div>
            </div>
            <div className={styles.contentArea}>
              <div className={styles.tagRow}>
                <span className={`${styles.badge} ${styles.levelBadge}`}>{course.level}</span>
                <span className={styles.badge}>{course.category}</span>
              </div>
              <h1 className={styles.title}>{course.title}</h1>
              <p className={styles.desc}>{course.description}</p>
              
              <div className={styles.tagRow}>
                <div className={styles.ratingBox}>
                  <Star size={14} fill="var(--warning-color)" color="var(--warning-color)" />
                  <span>{course.rating}</span>
                  <span className={styles.studentsText}>({course.ratingCount} student reviews)</span>
                </div>
                <div className={styles.ratingBox}>
                  <Users size={14} color="var(--text-light)" />
                  <span className={styles.studentsText}>{course.studentsCount} students enrolled</span>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Action Bar */}
          <div className={styles.checkoutBar}>
            <div className={styles.price}>${course.price}</div>
            <div className={styles.actionsGroup}>
              <button onClick={handleAddToCart} className={styles.cartBtn}>
                Add to Cart
              </button>
              <button onClick={handleEnroll} className={styles.enrollBtn}>
                Enroll Now
              </button>
            </div>
          </div>

          {/* Tabs Navigation Section */}
          <div className={styles.tabContainer}>
            <div className={styles.tabsHeader}>
              <button
                onClick={() => setActiveTab("overview")}
                className={`${styles.tabBtn} ${activeTab === "overview" ? styles.tabBtnActive : ""}`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("curriculum")}
                className={`${styles.tabBtn} ${activeTab === "curriculum" ? styles.tabBtnActive : ""}`}
              >
                Curriculum
              </button>
              <button
                onClick={() => setActiveTab("instructor")}
                className={`${styles.tabBtn} ${activeTab === "instructor" ? styles.tabBtnActive : ""}`}
              >
                Instructor
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`${styles.tabBtn} ${activeTab === "reviews" ? styles.tabBtnActive : ""}`}
              >
                Reviews ({course.ratingCount})
              </button>
            </div>

            <div className={styles.tabContent}>
              {activeTab === "overview" && (
                <div>
                  <h4>About this course</h4>
                  <p>
                    This comprehensive course will take you from the basics to advanced concepts of {course.title}. You'll learn instance management, user administration, security policies, workflows, business rules, and integration strategies.
                  </p>
                  <p style={{ marginTop: "1rem" }}>
                    Designed for IT professionals, system administrators, and developers looking to gain high-level ServiceNow certification. We provide full hands-on labs on real developer instances with simulated production incidents.
                  </p>
                </div>
              )}

              {activeTab === "curriculum" && (
                <div>
                  <h4>Course Syllabus</h4>
                  <div className={styles.syllabusList}>
                    {course.syllabus.map((topic, i) => (
                      <div key={i} className={styles.syllabusItem}>
                        <Compass size={16} color="var(--primary-color)" />
                        <span>Module {i + 1}: {topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "instructor" && (
                <div>
                  <h4>Meet your Instructor</h4>
                  <div style={{ display: "flex", gap: "1.5rem", marginTop: "1rem" }}>
                    <div
                      style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #6366f1, #3b82f6)",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.5rem",
                        fontWeight: "700",
                        flexShrink: 0
                      }}
                    >
                      {tutor.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h5 style={{ fontSize: "1.1rem", fontWeight: "700" }}>{tutor.name}</h5>
                      <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        {tutor.specialization} & Certified Trainer
                      </span>
                      <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>
                        {tutor.name} has over 10 years of enterprise IT experience. Specializing in ServiceNow architecture, cloud integration, and workflow optimization, teaching thousands of students globally.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className={styles.reviewsList}>
                  <div className={styles.reviewItem}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewUser}>Jessica Taylor</span>
                      <span style={{ color: "var(--text-light)" }}>May 10, 2026</span>
                    </div>
                    <div className={styles.ratingBox}>
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      Exceptional course content! The practice labs were very similar to actual admin incidents we get in our company. I cleared my CSA exam on the first attempt!
                    </p>
                  </div>

                  <div className={styles.reviewItem}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewUser}>Brian Kelly</span>
                      <span style={{ color: "var(--text-light)" }}>April 28, 2026</span>
                    </div>
                    <div className={styles.ratingBox}>
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                      <Star size={12} color="var(--text-light)" />
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      Very detailed syllabus. Scripting rules were explained with great simplicity. A bit fast in the third module, but overall worth every dollar.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className={styles.sidebarCol}>
          <h3 className={styles.sidebarTitle}>This course includes:</h3>
          <div className={styles.sidebarList}>
            <div className={styles.sidebarItem}>
              <Video size={16} color="var(--primary-color)" />
              <span>{course.lessonsCount - 6} Video Lessons</span>
            </div>
            <div className={styles.sidebarItem}>
              <Clock size={16} color="var(--primary-color)" />
              <span>{course.duration} Hours of Content</span>
            </div>
            <div className={styles.sidebarItem}>
              <Download size={16} color="var(--primary-color)" />
              <span>Downloadable Resources</span>
            </div>
            <div className={styles.sidebarItem}>
              <HelpCircle size={16} color="var(--primary-color)" />
              <span>Practice Labs & Mock Exams</span>
            </div>
            <div className={styles.sidebarItem}>
              <Award size={16} color="var(--primary-color)" />
              <span>Certificate of Completion</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
