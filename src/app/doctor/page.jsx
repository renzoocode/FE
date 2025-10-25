"use client";

import React, { useState } from "react";
import "@/styles/doctor.css";
import { useRouter } from "next/navigation";
import { Search, Bell, User, LogOut } from "lucide-react";

const DoctorDashboard = () => {
  const router = useRouter();
  const [appointments, setAppointments] = useState([
    {
      name: "John Doe",
      date: "2025-10-28",
      time: "10:30 AM",
      reason: "Routine Checkup",
      status: "Pending",
    },
    {
      name: "Jane Smith",
      date: "2025-10-29",
      time: "2:00 PM",
      reason: "Follow-up",
      status: "Completed",
    },
    {
      name: "Alex Green",
      date: "2025-11-01",
      time: "11:00 AM",
      reason: "Consultation",
      status: "Ongoing",
    },
  ]);

  const handleLogout = () => {
    alert("You have been logged out!");
    router.push("/auth/login");
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "status pending";
      case "Completed":
        return "status completed";
      case "Ongoing":
        return "status ongoing";
      default:
        return "status";
    }
  };

  return (
    <div className="doctor-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">🩺 MedTrack</div>
        <nav>
          <ul>
            <li className="active">Dashboard</li>
            <li>Patients</li>
            <li>Appointments</li>
            <li>Settings</li>
          </ul>
        </nav>
        <button className="logout" onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder="Search appointments..." />
          </div>
          <div className="profile-icons">
            <Bell className="icon" size={20} />
            <User className="icon" size={20} />
          </div>
        </header>

        <section className="table-section">
          <div className="table-header">
            <h2>Appointments Overview</h2>
            <button className="add-btn">+ Add Appointment</button>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt, index) => (
                  <tr key={index}>
                    <td>{appt.name}</td>
                    <td>{appt.date}</td>
                    <td>{appt.time}</td>
                    <td>{appt.reason}</td>
                    <td>
                      <span className={getStatusClass(appt.status)}>
                        {appt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DoctorDashboard;
