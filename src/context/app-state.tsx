"use client";

import React, { createContext, useContext, useState } from "react";

export interface Course {
  id: string;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: number; // in hours
  lessonsCount: number;
  price: number;
  rating: number;
  ratingCount: number;
  studentsCount: number;
  status: "Published" | "Draft";
  category: string;
  syllabus: string[];
}

export interface Tutor {
  id: string;
  name: string;
  email: string;
  specialization: string;
  coursesCount: number;
  studentsCount: number;
  rating: number;
  status: "Active" | "Inactive";
}

export interface Inquiry {
  id: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  message: string;
  status: "New" | "In Progress" | "Responded" | "Closed";
  date: string;
  response?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface Toast {
  id: string;
  message: string;
  type: "success" | "info" | "warning" | "error";
}

export interface ConfirmModalState {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
}

interface AppContextType {
  role: "Student" | "Admin";
  setRole: (role: "Student" | "Admin") => void;
  courses: Course[];
  addCourse: (course: Omit<Course, "id" | "rating" | "ratingCount" | "studentsCount">) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  tutors: Tutor[];
  addTutor: (tutor: Omit<Tutor, "id" | "rating" | "coursesCount" | "studentsCount">) => void;
  updateTutor: (id: string, tutor: Partial<Tutor>) => void;
  deleteTutor: (id: string) => void;
  inquiries: Inquiry[];
  updateInquiry: (id: string, inquiry: Partial<Inquiry>) => void;
  addInquiry: (inquiry: Omit<Inquiry, "id" | "date" | "status">) => void;
  notifications: AppNotification[];
  addNotification: (title: string, message: string) => void;
  markNotificationsAsRead: () => void;
  metrics: {
    totalStudents: number;
    totalCourses: number;
    totalRevenue: number;
    totalInquiries: number;
  };
  // Toasts
  toasts: Toast[];
  showToast: (message: string, type?: "success" | "info" | "warning" | "error") => void;
  dismissToast: (id: string) => void;
  // Confirm Modal
  confirmModal: ConfirmModalState;
  showConfirm: (title: string, message: string, onConfirm: () => void) => void;
  closeConfirm: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialCourses: Course[] = [
  {
    id: "course-1",
    title: "ServiceNow Administration Fundamentals",
    description: "Learn the core concepts of ServiceNow administration, including instance management, user management, security, and system configuration.",
    level: "Beginner",
    duration: 12,
    lessonsCount: 34,
    price: 299,
    rating: 4.6,
    ratingCount: 120,
    studentsCount: 1242,
    status: "Published",
    category: "Administration",
    syllabus: [
      "Introduction to the ServiceNow Platform",
      "User Interface & Branding Configuration",
      "Managing Users, Groups, and Roles",
      "Data Schema & Table Relations",
      "Basic Configuration & Scripting UI Policies",
      "Configuring SLA & Notifications",
      "Database View & Report Generation"
    ]
  },
  {
    id: "course-2",
    title: "ServiceNow Developer Training",
    description: "Master ServiceNow development including scripting, business rules, workflows, and integrations.",
    level: "Intermediate",
    duration: 18,
    lessonsCount: 36,
    price: 399,
    rating: 4.7,
    ratingCount: 90,
    studentsCount: 990,
    status: "Published",
    category: "Development",
    syllabus: [
      "Client Scripting vs. Server Scripting",
      "Business Rules & Script Includes",
      "Workflow Builder & Flow Designer",
      "REST & SOAP Web Service Integrations",
      "Service Portal Page Customization",
      "Scoped Applications & Deployment Strategy"
    ]
  },
  {
    id: "course-3",
    title: "ServiceNow ITSM Implementation",
    description: "Comprehensive study of IT Service Management implementation and best practices on the ServiceNow platform.",
    level: "Intermediate",
    duration: 15,
    lessonsCount: 30,
    price: 349,
    rating: 4.5,
    ratingCount: 78,
    studentsCount: 791,
    status: "Published",
    category: "ITSM",
    syllabus: [
      "Incident & Problem Management Design",
      "Change Management Lifecycle Config",
      "Service Catalog Setup & Request Fulfillment",
      "CMDB & Configuration Item Mapping",
      "ITSM Dashboards & Incident Metrics"
    ]
  },
  {
    id: "course-4",
    title: "ServiceNow HRSD Fundamentals",
    description: "Implement Human Resources Service Delivery workflows, case management, and employee service portals.",
    level: "Beginner",
    duration: 10,
    lessonsCount: 24,
    price: 249,
    rating: 4.4,
    ratingCount: 60,
    studentsCount: 544,
    status: "Published",
    category: "HRSD",
    syllabus: [
      "HR Case Management Overview",
      "Employee Service Center Customization",
      "HR Profiles & Security Restrictions",
      "Lifecycle Events & Onboarding Journeys"
    ]
  }
];

const initialTutors: Tutor[] = [
  {
    id: "tutor-1",
    name: "John Smith",
    email: "john.smith@example.com",
    specialization: "ServiceNow Admin",
    coursesCount: 5,
    studentsCount: 1234,
    rating: 4.8,
    status: "Active"
  },
  {
    id: "tutor-2",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    specialization: "ServiceNow Developer",
    coursesCount: 3,
    studentsCount: 987,
    rating: 4.9,
    status: "Active"
  },
  {
    id: "tutor-3",
    name: "Mike Wilson",
    email: "mike.w@example.com",
    specialization: "ServiceNow ITSM",
    coursesCount: 3,
    studentsCount: 755,
    rating: 4.7,
    status: "Active"
  },
  {
    id: "tutor-4",
    name: "Emily Davis",
    email: "emily.d@example.com",
    specialization: "ServiceNow HRSD",
    coursesCount: 2,
    studentsCount: 543,
    rating: 4.6,
    status: "Inactive"
  }
];

const initialInquiries: Inquiry[] = [
  {
    id: "inq-1",
    studentName: "Sarah Johnson",
    studentEmail: "sarah.johnson@email.com",
    courseId: "course-1",
    courseTitle: "ServiceNow Administration Fundamentals",
    message: "Hi, I am interested in learning ServiceNow Administration. Can you provide more details about the course curriculum, duration and pricing? Thank you!",
    status: "New",
    date: "May 18, 2024 at 10:30 AM"
  },
  {
    id: "inq-2",
    studentName: "Mike Chen",
    studentEmail: "mike.chen@email.com",
    courseId: "course-2",
    courseTitle: "ServiceNow Developer Training",
    message: "What are the prerequisites for the ServiceNow Developer Training? Do I need to be certified as an admin first?",
    status: "In Progress",
    date: "May 18, 2024 at 09:15 AM"
  },
  {
    id: "inq-3",
    studentName: "Emily Davis",
    studentEmail: "emily.davis@email.com",
    courseId: "course-3",
    courseTitle: "ServiceNow ITSM Implementation",
    message: "Can you provide course completion certificates? I need to submit it to my employer for tuition reimbursement.",
    status: "Responded",
    date: "May 17, 2024 at 04:00 PM",
    response: "Yes Emily, absolutely! Upon successful completion of all modules and practice labs, you will receive a printable Certificate of Completion showing the hours and topics covered. This is widely accepted for employee training reimbursement."
  },
  {
    id: "inq-4",
    studentName: "David Wilson",
    studentEmail: "david.wilson@email.com",
    courseId: "course-4",
    courseTitle: "ServiceNow HRSD Fundamentals",
    message: "Is there any discount available for group bookings? We have 5 team members wanting to enroll together.",
    status: "Closed",
    date: "May 17, 2024 at 11:20 AM",
    response: "Hi David, yes, we offer a 15% discount for groups of 5 or more. Please email our billing team directly at billing@servicelearn.com to set up a corporate invoice."
  },
  {
    id: "inq-5",
    studentName: "Marcus Aurelius",
    studentEmail: "marcus.aurelius@example.com",
    courseId: "course-2",
    courseTitle: "ServiceNow Developer Training",
    message: "Does this prepare me for the ServiceNow Certified System Administrator (CSA) exam?",
    status: "New",
    date: "May 18, 2024 at 03:47 PM"
  },
  {
    id: "inq-6",
    studentName: "Chloe Bennett",
    studentEmail: "chloe.bennett@example.com",
    courseId: "course-1",
    courseTitle: "ServiceNow Administration Fundamentals",
    message: "Is there a live session, or is the course fully pre-recorded?",
    status: "In Progress",
    date: "May 18, 2024 at 03:46 PM"
  },
  {
    id: "inq-7",
    studentName: "Jessica Taylor",
    studentEmail: "jessica.taylor@example.com",
    courseId: "course-3",
    courseTitle: "ServiceNow ITSM Implementation",
    message: "Are there hands-on labs on a real ServiceNow developer instance?",
    status: "New",
    date: "May 18, 2024 at 03:46 PM"
  },
  {
    id: "inq-8",
    studentName: "Liam Neeson",
    studentEmail: "liam.neeson@example.com",
    courseId: "course-4",
    courseTitle: "ServiceNow HRSD Fundamentals",
    message: "How long do I get access to the materials after enrolling?",
    status: "New",
    date: "May 18, 2024 at 03:45 PM"
  }
];

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<"Student" | "Admin">("Student");
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [tutors, setTutors] = useState<Tutor[]>(initialTutors);
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: "notif-1",
      title: "Welcome to ServiceLearn!",
      message: "Start learning ServiceNow today with industry expert tutors.",
      time: "2 mins ago",
      read: false
    }
  ]);

  // Toasts State
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // Confirm Modal State
  const [confirmModal, setConfirmModal] = useState<ConfirmModalState>({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: () => {}
  });

  // Static Dashboard Metrics (computed dynamically based on state sizes where possible)
  const [metrics, setMetrics] = useState({
    totalStudents: 2847,
    totalCourses: 24,
    totalRevenue: 45678,
    totalInquiries: 156
  });

  const showToast = (message: string, type: "success" | "info" | "warning" | "error" = "success") => {
    const id = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto dismiss after 4 seconds
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showConfirm = (title: string, message: string, onConfirm: () => void) => {
    setConfirmModal({
      isOpen: true,
      title,
      message,
      onConfirm: () => {
        onConfirm();
        closeConfirm();
      }
    });
  };

  const closeConfirm = () => {
    setConfirmModal((prev) => ({ ...prev, isOpen: false }));
  };

  const addCourse = (newCourse: Omit<Course, "id" | "rating" | "ratingCount" | "studentsCount">) => {
    const course: Course = {
      ...newCourse,
      id: `course-${Date.now()}`,
      rating: 5.0,
      ratingCount: 1,
      studentsCount: 0
    };
    setCourses((prev) => [course, ...prev]);
    addNotification("New Course Added", `Course "${course.title}" has been successfully created.`);
    setMetrics(prev => ({
      ...prev,
      totalCourses: prev.totalCourses + 1
    }));
    showToast(`Course "${course.title}" created successfully!`, "success");
  };

  const updateCourse = (id: string, updatedFields: Partial<Course>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );
    showToast("Course details updated successfully!", "success");
  };

  const deleteCourse = (id: string) => {
    const targetCourse = courses.find((c) => c.id === id);
    if (!targetCourse) return;

    setCourses((prev) => prev.filter((c) => c.id !== id));
    setMetrics(prev => ({
      ...prev,
      totalCourses: Math.max(0, prev.totalCourses - 1)
    }));
    showToast(`"${targetCourse.title}" deleted successfully.`, "success");
  };

  const addTutor = (newTutor: Omit<Tutor, "id" | "rating" | "coursesCount" | "studentsCount">) => {
    const tutor: Tutor = {
      ...newTutor,
      id: `tutor-${Date.now()}`,
      rating: 5.0,
      coursesCount: 0,
      studentsCount: 0
    };
    setTutors((prev) => [tutor, ...prev]);
    addNotification("New Tutor Added", `Tutor ${tutor.name} has joined the platform.`);
    showToast(`Tutor "${tutor.name}" added successfully!`, "success");
  };

  const updateTutor = (id: string, updatedFields: Partial<Tutor>) => {
    setTutors((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
    showToast("Tutor profile updated successfully!", "success");
  };

  const deleteTutor = (id: string) => {
    const targetTutor = tutors.find((t) => t.id === id);
    if (!targetTutor) return;

    setTutors((prev) => prev.filter((t) => t.id !== id));
    showToast(`Tutor "${targetTutor.name}" deleted successfully.`, "success");
  };

  const addInquiry = (newInq: Omit<Inquiry, "id" | "date" | "status">) => {
    const inq: Inquiry = {
      ...newInq,
      id: `inq-${Date.now()}`,
      status: "New",
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setInquiries((prev) => [inq, ...prev]);
    addNotification("New Student Inquiry", `${inq.studentName} asked a question.`);
    setMetrics(prev => ({
      ...prev,
      totalInquiries: prev.totalInquiries + 1
    }));
    showToast("Your inquiry has been submitted successfully!", "success");
  };

  const updateInquiry = (id: string, updatedFields: Partial<Inquiry>) => {
    setInquiries((prev) =>
      prev.map((inq) => {
        if (inq.id === id) {
          const status = updatedFields.response ? "Responded" as const : (updatedFields.status || inq.status);
          return { ...inq, ...updatedFields, status };
        }
        return inq;
      })
    );
    if (updatedFields.response) {
      showToast("Response sent successfully!", "success");
    } else {
      showToast("Inquiry status updated.", "info");
    }
  };

  const addNotification = (title: string, message: string) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      time: "Just now",
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // NOTE: Simulator loop has been fully disabled per user request to use rich static data instead.

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        courses,
        addCourse,
        updateCourse,
        deleteCourse,
        tutors,
        addTutor,
        updateTutor,
        deleteTutor,
        inquiries,
        updateInquiry,
        addInquiry,
        notifications,
        addNotification,
        markNotificationsAsRead,
        metrics,
        toasts,
        showToast,
        dismissToast,
        confirmModal,
        showConfirm,
        closeConfirm
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }
  return context;
};
