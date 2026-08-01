"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/app-state";
import styles from "./page.module.css";
import { Star, ArrowRight, BookOpen, Compass, Award } from "lucide-react";

export default function StudentHome() {
  const { courses, setRole } = useAppState();
  const router = useRouter();

  // Filter only published courses for featured grid
  const featuredCourses = courses.filter((c) => c.status === "Published").slice(0, 4);

  const handleExploreCourses = () => {
    router.push("/courses");
  };

  const handleOurTutors = () => {
    setRole("Admin");
    router.push("/admin/tutors");
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Banner */}
      <section className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Advance Your Career with<br />ServiceNow Expertise
          </h1>
          <p className={styles.heroSubtext}>
            Industry-focused courses, expert tutors, and hands-on learning to help you master ServiceNow administration, developer scripting, and ITSM implementations.
          </p>
          <div className={styles.ctaGroup}>
            <button onClick={handleExploreCourses} className={styles.primaryBtn}>
              Explore Courses
            </button>
            <button onClick={handleOurTutors} className={styles.secondaryBtn}>
              Our Tutors
            </button>
          </div>
        </div>

        <div className={styles.heroVisual}>
          {/* Main Simulated Screen */}
          <div className={styles.laptopMockup}>
            <div className={styles.laptopScreen}>
              <div className={styles.screenHeader}>
                <div className={styles.dotGroup}>
                  <span className={styles.dotRed}></span>
                  <span className={styles.dotYellow}></span>
                  <span className={styles.dotGreen}></span>
                </div>
                <div className={styles.mockAddressBar}>servicelearn.com/courses</div>
              </div>
              <div className={styles.screenBody}>
                {/* Mock dashboard content */}
                <div className={styles.mockStats}>
                  <div className={styles.mockStatCard}></div>
                  <div className={styles.mockStatCard}></div>
                </div>
                <div className={styles.mockChart}></div>
              </div>
            </div>
          </div>
          
          {/* Floating Feature Cards */}
          <div className={`${styles.floatingCard} ${styles.cardLearn}`}>
            <div className={styles.cardIconBox} style={{ background: "linear-gradient(135deg, #818cf8, #4f46e5)" }}>
              <BookOpen size={14} color="white" />
            </div>
            <div className={styles.cardText}>
              <span className={styles.cardTitleText}>Learn</span>
              <span className={styles.cardSubText}>34 Lessons</span>
            </div>
          </div>

          <div className={`${styles.floatingCard} ${styles.cardPractice}`}>
            <div className={styles.cardIconBox} style={{ background: "linear-gradient(135deg, #34d399, #059669)" }}>
              <Compass size={14} color="white" />
            </div>
            <div className={styles.cardText}>
              <span className={styles.cardTitleText}>Practice</span>
              <span className={styles.cardSubText}>Labs & Exams</span>
            </div>
          </div>

          <div className={`${styles.floatingCard} ${styles.cardCertify}`}>
            <div className={styles.cardIconBox} style={{ background: "linear-gradient(135deg, #fbbf24, #d97706)" }}>
              <Award size={14} color="white" />
            </div>
            <div className={styles.cardText}>
              <span className={styles.cardTitleText}>Certify</span>
              <span className={styles.cardSubText}>Official CSA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section>
        <div className={styles.featuredHeader}>
          <h2 className={styles.sectionTitle}>Featured Courses</h2>
          <Link href="/courses" className={styles.viewAllLink}>
            View All <ArrowRight size={14} style={{ display: "inline", verticalAlign: "middle" }} />
          </Link>
        </div>

        <div className={styles.coursesGrid}>
          {featuredCourses.map((course) => (
            <Link
              href={`/courses/${course.id}`}
              key={course.id}
              className={styles.courseCard}
            >
              <div className={styles.cardHeader}>
                <span className={styles.categoryTag}>{course.category}</span>
                <div className={styles.logoBox}>servicenow</div>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{course.title}</h3>
                
                <div className={styles.badgeGroup}>
                  <span
                    className={`${styles.levelBadge} ${
                      course.level === "Beginner"
                        ? styles.levelBeginner
                        : course.level === "Intermediate"
                        ? styles.levelIntermediate
                        : styles.levelAdvanced
                    }`}
                  >
                    {course.level}
                  </span>
                  
                  <div className={styles.ratingBox}>
                    <Star size={12} fill="var(--warning-color)" color="var(--warning-color)" />
                    <span>
                      {course.rating} ({course.ratingCount})
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
