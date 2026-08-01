"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppState } from "@/context/app-state";
import styles from "./courses.module.css";
import { Search, Star, Clock, BookOpen } from "lucide-react";

export default function StudentCourses() {
  const { courses } = useAppState();
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("popular");

  // Filter only Published courses for student view
  const publishedCourses = courses.filter((c) => c.status === "Published");

  const filteredCourses = publishedCourses
    .filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = levelFilter === "All" || course.level === levelFilter;
      const matchesCategory = categoryFilter === "All" || course.category === categoryFilter;
      return matchesSearch && matchesLevel && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "popular") {
        return b.studentsCount - a.studentsCount; // sort by students count
      }
      if (sortBy === "price-low") {
        return a.price - b.price;
      }
      if (sortBy === "price-high") {
        return b.price - a.price;
      }
      if (sortBy === "rating") {
        return b.rating - a.rating;
      }
      return 0;
    });

  return (
    <div className={`${styles.container} animate-fade-in`}>
      {/* Header Titles */}
      <div>
        <h1 className={styles.headerTitle}>Courses</h1>
        <p className={styles.headerSub}>Browse our wide range of ServiceNow courses.</p>
      </div>

      {/* Filter Row */}
      <div className={styles.filterRow}>
        <div className={styles.searchWrapper}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.selectGroup}>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className={styles.selectInput}
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={styles.selectInput}
          >
            <option value="All">All Categories</option>
            <option value="Administration">Administration</option>
            <option value="Development">Development</option>
            <option value="ITSM">ITSM</option>
            <option value="HRSD">HRSD</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={styles.selectInput}
          >
            <option value="popular">Sort by: Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Sort by: Rating</option>
          </select>
        </div>
      </div>

      {/* Courses List */}
      <div className={styles.courseList}>
        {filteredCourses.length === 0 ? (
          <div className={styles.noResults}>No courses found matching your criteria.</div>
        ) : (
          filteredCourses.map((course) => (
            <div key={course.id} className={styles.courseCard}>
              {/* Left Logo Panel */}
              <div className={styles.cardLogoArea}>
                <div className={styles.logoBox}>servicenow</div>
              </div>

              {/* Middle Main Content */}
              <div className={styles.cardDetails}>
                <div className={styles.cardMetaTop}>
                  <h3 className={styles.cardTitle}>{course.title}</h3>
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
                </div>

                <p className={styles.cardDesc}>{course.description}</p>

                <div className={styles.metaRow}>
                  <div className={styles.metaItem}>
                    <Clock size={14} />
                    <span>{course.duration} Hours</span>
                  </div>
                  <div className={styles.metaItem}>
                    <BookOpen size={14} />
                    <span>{course.lessonsCount} Lessons</span>
                  </div>
                  <div className={styles.metaItem}>
                    <Star size={14} fill="var(--warning-color)" color="var(--warning-color)" />
                    <span>{course.rating}</span>
                  </div>
                </div>
              </div>

              {/* Right Action panel */}
              <div className={styles.cardActions}>
                <div className={styles.ratingGroup}>
                  <Star size={14} fill="var(--warning-color)" color="var(--warning-color)" />
                  <span>{course.rating}</span>
                  <span className={styles.ratingCount}>({course.ratingCount})</span>
                </div>
                <div className={styles.price}>${course.price}</div>
                <Link href={`/courses/${course.id}`} className={styles.detailsBtn}>
                  View Details
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
