"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/app-state";
import styles from "./dashboard.module.css";
import {
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  DollarSign,
  MessageSquare,
  ArrowRight
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

const chartData = [
  { name: "Mon", thisWeek: 120, lastWeek: 90 },
  { name: "Tue", thisWeek: 200, lastWeek: 150 },
  { name: "Wed", thisWeek: 150, lastWeek: 110 },
  { name: "Thu", thisWeek: 300, lastWeek: 220 },
  { name: "Fri", thisWeek: 250, lastWeek: 180 },
  { name: "Sat", thisWeek: 400, lastWeek: 310 },
  { name: "Sun", thisWeek: 350, lastWeek: 270 }
];

export default function AdminDashboard() {
  const router = useRouter();
  const { courses, inquiries, metrics, setRole } = useAppState();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const popularCourses = [...courses]
    .sort((a, b) => b.studentsCount - a.studentsCount)
    .slice(0, 4);

  const recentInquiries = inquiries.slice(0, 4);

  return (
    <div className={`${styles.container} animate-fade-in`}>
      {/* Header section */}
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.headerTitle}>Admin Dashboard</h1>
          <p className={styles.headerSub}>Welcome back! Here's what's happening with your platform.</p>
        </div>
        <div className={styles.dateRange}>May 12 - May 18, 2024</div>
      </div>

      {/* Metrics Row */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <span className={styles.metricTitle}>Total Students</span>
          <div className={styles.metricValRow}>
            <span className={styles.metricVal}>{metrics.totalStudents.toLocaleString()}</span>
            <span className={`${styles.metricChange} ${styles.changePositive}`}>
              <TrendingUp size={14} /> +12.5%
              <span className={styles.changeLabel}>vs last week</span>
            </span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <span className={styles.metricTitle}>Total Courses</span>
          <div className={styles.metricValRow}>
            <span className={styles.metricVal}>{metrics.totalCourses}</span>
            <span className={`${styles.metricChange} ${styles.changePositive}`}>
              <TrendingUp size={14} /> +8.3%
              <span className={styles.changeLabel}>vs last week</span>
            </span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <span className={styles.metricTitle}>Total Revenue</span>
          <div className={styles.metricValRow}>
            <span className={styles.metricVal}>${metrics.totalRevenue.toLocaleString()}</span>
            <span className={`${styles.metricChange} ${styles.changePositive}`}>
              <TrendingUp size={14} /> +15.2%
              <span className={styles.changeLabel}>vs last week</span>
            </span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <span className={styles.metricTitle}>Total Inquiries</span>
          <div className={styles.metricValRow}>
            <span className={styles.metricVal}>{metrics.totalInquiries}</span>
            <span className={`${styles.metricChange} ${styles.changePositive}`}>
              <TrendingUp size={14} /> +5.7%
              <span className={styles.changeLabel}>vs last week</span>
            </span>
          </div>
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className={styles.chartContainer}>
        <div className={styles.chartHeader}>
          <h3 className={styles.chartTitle}>Enrollments Overview</h3>
          <div className={styles.chartLegend}>
            <div className={styles.legendItem}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#6366f1" }}></div>
              <span>This Week</span>
            </div>
            <div className={styles.legendItem}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#94a3b8" }}></div>
              <span>Last Week</span>
            </div>
          </div>
        </div>

        <div style={{ width: "100%", height: 300 }}>
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorThisWeek" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLastWeek" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-light)" fontSize={12} tickLine={false} />
                <YAxis stroke="var(--text-light)" fontSize={12} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="thisWeek" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorThisWeek)" />
                <Area type="monotone" dataKey="lastWeek" stroke="#94a3b8" strokeWidth={2} fillOpacity={1} fill="url(#colorLastWeek)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--text-light)" }}>
              Loading charts...
            </div>
          )}
        </div>
      </div>

      {/* Popular Courses & Inquiries Grid */}
      <div className={styles.bottomGrid}>
        {/* Popular Courses */}
        <div className={styles.gridCard}>
          <div className={styles.cardHeaderRow}>
            <h3 className={styles.cardTitle}>Popular Courses</h3>
            <Link href="/admin/courses" className={styles.viewAll}>
              View All
            </Link>
          </div>

          <div className={styles.popularList}>
            {popularCourses.map((course, i) => (
              <div key={course.id} className={styles.popularItem}>
                <div className={styles.popularInfo}>
                  <span className={styles.popularName}>
                    {i + 1}. {course.title}
                  </span>
                  <span className={styles.popularMeta}>
                    {course.studentsCount.toLocaleString()} enrollments
                  </span>
                </div>
                <span className={styles.popularCount}>${course.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Inquiries Feed */}
        <div className={styles.gridCard}>
          <div className={styles.cardHeaderRow}>
            <h3 className={styles.cardTitle}>Recent Inquiries</h3>
            <Link href="/admin/inquiries" className={styles.viewAll}>
              View All
            </Link>
          </div>

          <div className={styles.inquiryFeed}>
            {recentInquiries.map((inq) => (
              <div
                key={inq.id}
                onClick={() => router.push(`/admin/inquiries/${inq.id}`)}
                className={styles.inquiryItem}
              >
                <div className={styles.inqAvatar}>
                  {inq.studentName.split(" ").map(n => n[0]).join("")}
                </div>
                <div className={styles.inqBody}>
                  <div className={styles.inqTop}>
                    <span className={styles.inqName}>{inq.studentName}</span>
                    <span className={styles.inqTime}>{inq.date.split(" at ")[0]}</span>
                  </div>
                  <span className={styles.inqMsg}>{inq.message}</span>
                  <span className={styles.inqBadge}>{inq.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
