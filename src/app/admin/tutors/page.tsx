"use client";

import React, { useState } from "react";
import { useAppState, Tutor } from "@/context/app-state";
import styles from "./tutors.module.css";
import { Plus, Search, Edit2, Trash2, X, Star } from "lucide-react";

export default function AdminTutors() {
  const { tutors, addTutor, updateTutor, deleteTutor, showConfirm } = useAppState();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modal forms state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTutor, setEditingTutor] = useState<Tutor | null>(null);

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [specialization, setSpecialization] = useState("ServiceNow Admin");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  const filteredTutors = tutors.filter((tutor) => {
    const matchesSearch =
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || tutor.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenAddModal = () => {
    setEditingTutor(null);
    setName("");
    setEmail("");
    setSpecialization("ServiceNow Admin");
    setStatus("Active");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (tutor: Tutor) => {
    setEditingTutor(tutor);
    setName(tutor.name);
    setEmail(tutor.email);
    setSpecialization(tutor.specialization);
    setStatus(tutor.status);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    const tutor = tutors.find((t) => t.id === id);
    if (!tutor) return;

    showConfirm(
      "Confirm Deletion",
      `Are you sure you want to delete tutor "${tutor.name}"? This action cannot be undone.`,
      () => {
        deleteTutor(id);
      }
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const tutorData = {
      name,
      email,
      specialization,
      status
    };

    if (editingTutor) {
      updateTutor(editingTutor.id, tutorData);
    } else {
      addTutor(tutorData);
    }

    setIsModalOpen(false);
  };

  return (
    <div className={`${styles.container} animate-fade-in`}>
      {/* Header Area */}
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.headerTitle}>Tutor Management</h1>
          <p className={styles.headerSub}>Manage your tutors and their profiles.</p>
        </div>
        <button onClick={handleOpenAddModal} className={styles.addBtn}>
          <Plus size={16} /> Add New Tutor
        </button>
      </div>

      {/* Filter row */}
      <div className={styles.filterRow}>
        <div className={styles.searchWrapper}>
          <Search size={16} color="var(--text-light)" />
          <input
            type="text"
            placeholder="Search tutors by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={styles.selectInput}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Tutors Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tutor Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Courses</th>
              <th>Students</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTutors.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "2rem" }}>
                  No tutors found.
                </td>
              </tr>
            ) : (
              filteredTutors.map((tutor) => (
                <tr key={tutor.id}>
                  <td className={styles.tutorName}>{tutor.name}</td>
                  <td className={styles.email}>{tutor.email}</td>
                  <td>{tutor.specialization}</td>
                  <td>{tutor.coursesCount}</td>
                  <td>{tutor.studentsCount.toLocaleString()}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                      <Star size={14} fill="var(--warning-color)" color="var(--warning-color)" />
                      <span>{tutor.rating}</span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`${styles.statusBadge} ${
                        tutor.status === "Active" ? styles.statusActive : styles.statusInactive
                      }`}
                    >
                      {tutor.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionsCell}>
                      <button
                        onClick={() => handleOpenEditModal(tutor)}
                        className={`${styles.actionBtn} ${styles.editBtn}`}
                        title="Edit tutor"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(tutor.id)}
                        className={`${styles.actionBtn} ${styles.deleteBtn}`}
                        title="Delete tutor"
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

      {/* Add / Edit Tutor Modal overlay */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {editingTutor ? "Edit Tutor" : "Add New Tutor"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className={styles.closeBtn}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className={styles.modalForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Tutor Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Smith"
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. john.smith@example.com"
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Specialization</label>
                <select
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  className={styles.formSelect}
                >
                  <option value="ServiceNow Admin">ServiceNow Admin</option>
                  <option value="ServiceNow Developer">ServiceNow Developer</option>
                  <option value="ServiceNow ITSM">ServiceNow ITSM</option>
                  <option value="ServiceNow HRSD">ServiceNow HRSD</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className={styles.formSelect}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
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
                  {editingTutor ? "Save Changes" : "Add Tutor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
