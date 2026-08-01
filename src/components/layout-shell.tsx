"use client";

import React from "react";
import { AppStateProvider, useAppState } from "@/context/app-state";
import Sidebar from "./sidebar";
import Header from "./header";
import { X } from "lucide-react";
import styles from "./layout-overlays.module.css";

function OverlaysWrapper() {
  const { toasts, dismissToast, confirmModal, closeConfirm } = useAppState();

  return (
    <>
      {/* Toast Notification Feed */}
      {toasts.length > 0 && (
        <div className={styles.toastContainer}>
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`${styles.toast} ${
                toast.type === "success"
                  ? styles.toastSuccess
                  : toast.type === "info"
                  ? styles.toastInfo
                  : toast.type === "warning"
                  ? styles.toastWarning
                  : styles.toastError
              }`}
            >
              <span>{toast.message}</span>
              <button onClick={() => dismissToast(toast.id)} className={styles.toastClose}>
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Deletion / Action Confirmation Modal */}
      {confirmModal.isOpen && (
        <div className={styles.confirmOverlay}>
          <div className={styles.confirmBox}>
            <h3 className={styles.confirmTitle}>{confirmModal.title}</h3>
            <p className={styles.confirmMessage}>{confirmModal.message}</p>
            <div className={styles.confirmActions}>
              <button onClick={closeConfirm} className={styles.cancelBtn}>
                Cancel
              </button>
              <button onClick={confirmModal.onConfirm} className={styles.confirmBtn}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <AppStateProvider>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Header />
          <main className="page-body">{children}</main>
        </div>
      </div>
      <OverlaysWrapper />
    </AppStateProvider>
  );
}
