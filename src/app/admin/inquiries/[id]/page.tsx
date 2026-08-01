"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppState } from "@/context/app-state";
import styles from "./detail.module.css";
import { ArrowLeft, Send } from "lucide-react";

export default function AdminInquiryDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const { inquiries, updateInquiry } = useAppState();
  const [responseMsg, setResponseMsg] = useState("");

  const inquiry = inquiries.find((inq) => inq.id === id);

  useEffect(() => {
    // If we open a "New" inquiry, automatically mark it as "In Progress"
    if (inquiry && inquiry.status === "New") {
      updateInquiry(inquiry.id, { status: "In Progress" });
    }
  }, [inquiry, updateInquiry]);

  if (!inquiry) {
    return (
      <div style={{ textAlign: "center", padding: "4rem" }}>
        <h2>Inquiry Not Found</h2>
        <p style={{ margin: "1rem 0", color: "var(--text-muted)" }}>
          The inquiry you are looking for does not exist or has been archived.
        </p>
        <button onClick={() => router.push("/admin/inquiries")} className={styles.backBtn}>
          <ArrowLeft size={16} /> Back to Inquiries
        </button>
      </div>
    );
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateInquiry(inquiry.id, { status: e.target.value as any });
  };

  const handleSendResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!responseMsg.trim()) return;

    updateInquiry(inquiry.id, {
      response: responseMsg,
      status: "Responded"
    });
    
    setResponseMsg("");
    router.push("/admin/inquiries");
  };

  return (
    <div className="animate-fade-in">
      {/* Back link */}
      <button onClick={() => router.push("/admin/inquiries")} className={styles.backBtn}>
        <ArrowLeft size={16} />
        <span>Back to Inquiries</span>
      </button>

      {/* Main Two Column layout */}
      <div className={styles.layout}>
        {/* Left Hand Cards */}
        <div className={styles.sidebarCards}>
          {/* Student Profile Card */}
          <div className={styles.infoCard}>
            <div className={styles.avatar}>
              {inquiry.studentName.split(" ").map(n => n[0]).join("")}
            </div>
            <div className={styles.studentInfo}>
              <h3 className={styles.studentName}>{inquiry.studentName}</h3>
              <span className={styles.studentEmail}>{inquiry.studentEmail}</span>
              <span className={styles.studentPhone}>+1 (555) 123-4567</span>
            </div>
            <span className={styles.submitDate}>{inquiry.date}</span>
          </div>

          {/* Status Panel Card */}
          <div className={styles.metaCard}>
            <div>
              <span className={styles.metaLabel}>Status</span>
              <select
                value={inquiry.status}
                onChange={handleStatusChange}
                className={styles.statusSelect}
                style={{ marginTop: "0.35rem" }}
              >
                <option value="New">New</option>
                <option value="In Progress">In Progress</option>
                <option value="Responded">Responded</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div>
              <span className={styles.metaLabel}>Course of Interest</span>
              <div className={styles.courseInterest} style={{ marginTop: "0.35rem" }}>
                {inquiry.courseTitle}
              </div>
            </div>
          </div>
        </div>

        {/* Right Hand Message Card */}
        <div className={styles.mainCard}>
          {/* Student Message */}
          <div className={styles.messageSection}>
            <span className={styles.sectionHeader}>Message</span>
            <p className={styles.messageText}>{inquiry.message}</p>
          </div>

          {/* Admin Response Editor */}
          <div className={styles.replySection}>
            <span className={styles.sectionHeader}>Response</span>
            {inquiry.response ? (
              <div className={styles.existingResponse}>
                <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>You responded:</div>
                <div>{inquiry.response}</div>
              </div>
            ) : (
              <form onSubmit={handleSendResponse}>
                <textarea
                  value={responseMsg}
                  onChange={(e) => setResponseMsg(e.target.value)}
                  placeholder="Type your response here..."
                  className={styles.replyTextarea}
                  required
                />
                <div className={styles.submitRow} style={{ marginTop: "1rem" }}>
                  <button type="submit" className={styles.sendBtn}>
                    Send Response
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
