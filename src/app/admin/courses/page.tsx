"use client";

import React, { useState } from "react";
import { useAppState, Course } from "@/context/app-state";
import styles from "./courses.module.css";
import { Plus, Search, Edit2, Trash2, X } from "lucide-react";

export default function AdminCourses() {
  const { courses, addCourse, updateCourse, deleteCourse, showConfirm } = useAppState();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");

  // Modal forms state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  
  // Fields state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [level, setLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [duration, setDuration] = useState(10);
  const [lessonsCount, setLessonsCount] = useState(20);
  const [price, setPrice] = useState(199);
  const [category, setCategory] = useState("Administration");
  const [status, setStatus] = useState<"Published" | "Draft">("Published");
  const [syllabusInput, setSyllabusInput] = useState("");

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || course.status === statusFilter;
    const matchesLevel = levelFilter === "All" || course.level === levelFilter;
    return matchesSearch && matchesStatus && matchesLevel;
  });

  const handleOpenAddModal = () => {
    setEditingCourse(null);
    setTitle("");
    setDescription("");
    setLevel("Beginner");
    setDuration(12);
    setLessonsCount(24);
    setPrice(299);
    setCategory("Administration");
    setStatus("Published");
    setSyllabusInput("Module 1 Intro, Module 2 Config, Module 3 Scripting");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (course: Course) => {
    setEditingCourse(course);
    setTitle(course.title);
    setDescription(course.description);
    setLevel(course.level);
    setDuration(course.duration);
    setLessonsCount(course.lessonsCount);
    setPrice(course.price);
    setCategory(course.category);
    setStatus(course.status);
    setSyllabusInput(course.syllabus.join(", "));
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    const course = courses.find((c) => c.id === id);
    if (!course) return;

    showConfirm(
      "Confirm Deletion",
      `Are you sure you want to delete the course "${course.title}"? This action cannot be undone.`,
      () => {
        deleteCourse(id);
      }
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const syllabusArray = syllabusInput
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    const courseData = {
      title,
      description,
      level,
      duration: Number(duration),
      lessonsCount: Number(lessonsCount),
      price: Number(price),
      category,
      status,
      syllabus: syllabusArray
    };

    if (editingCourse) {
      updateCourse(editingCourse.id, courseData);
    } else {
      addCourse(courseData);
    }

    setIsModalOpen(false);
  };

  return (
    <div className={`${styles.container} animate-fade-in`}>
      {/* Header Area */}
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.headerTitle}>Course Management</h1>
          <p className={styles.headerSub}>Manage your courses and their content.</p>
        </div>
        <button onClick={handleOpenAddModal} className={styles.addBtn}>
          <Plus size={16} /> Add New Course
        </button>
      </div>

      {/* Filter Row */}
      <div className={styles.filterRow}>
        <div className={styles.searchWrapper}>
          <Search size={16} color="var(--text-light)" />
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
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.selectInput}
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>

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
        </div>
      </div>

      {/* Courses Data Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Course Name</th>
              <th>Level</th>
              <th>Lessons</th>
              <th>Students</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "2rem" }}>
                  No courses found.
                </td>
              </tr>
            ) : (
              filteredCourses.map((course) => (
                <tr key={course.id}>
                  <td className={styles.courseName}>{course.title}</td>
                  <td>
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
                  </td>
                  <td>{course.lessonsCount}</td>
                  <td>{course.studentsCount.toLocaleString()}</td>
                  <td>${course.price}</td>
                  <td>
                    <span
                      className={`${styles.statusBadge} ${
                        course.status === "Published" ? styles.statusPublished : styles.statusDraft
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionsCell}>
                      <button
                        onClick={() => handleOpenEditModal(course)}
                        className={`${styles.actionBtn} ${styles.editBtn}`}
                        title="Edit course"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className={`${styles.actionBtn} ${styles.deleteBtn}`}
                        title="Delete course"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Course Modal overlay */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {editingCourse ? "Edit Course" : "Add New Course"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className={styles.closeBtn}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className={styles.modalForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Course Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. ServiceNow ITSM Implementation"
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Description</label>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide a detailed description of the course..."
                  className={styles.formTextarea}
                />
              </div>

              <div className={styles.rowInputs}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={styles.formSelect}
                  >
                    <option value="Administration">Administration</option>
                    <option value="Development">Development</option>
                    <option value="ITSM">ITSM</option>
                    <option value="HRSD">HRSD</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Level</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as any)}
                    className={styles.formSelect}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className={styles.rowInputs}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Lessons Count</label>
                  <input
                    type="number"
                    required
                    value={lessonsCount}
                    onChange={(e) => setLessonsCount(Number(e.target.value))}
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Duration (Hours)</label>
                  <input
                    type="number"
                    required
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className={styles.formInput}
                  />
                </div>
              </div>

              <div className={styles.rowInputs}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Price ($)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className={styles.formInput}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className={styles.formSelect}
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Syllabus Modules (comma separated)</label>
                <input
                  type="text"
                  required
                  value={syllabusInput}
                  onChange={(e) => setSyllabusInput(e.target.value)}
                  placeholder="Module 1, Module 2, Module 3..."
                  className={styles.formInput}
                />
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={styles.cancelBtn}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.saveBtn}>
                  {editingCourse ? "Save Changes" : "Create Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
