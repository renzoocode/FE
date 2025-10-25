"use client";

import React, { useState, useEffect } from "react"; // ✅ added useEffect
import "@/styles/Patient.css";
import { useRouter } from "next/navigation";
import { Search, PlusCircle, Bell, User, LogOut } from "lucide-react";
import axios from "axios"; // ✅ added axios

const PatientDashboard = () => {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    reason: "",
  });

  const patientId = 1; // ✅ replace with logged-in patient's ID (e.g. from JWT or context)

  // ✅ Fetch appointments from backend when page loads
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/patients/${patientId}/appointments`
        );
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };

    fetchAppointments();
  }, []);

  const handleLogout = () => {
    alert("You have been logged out!");
    router.push("/auth/login");
  };

  // ✅ Updated to save appointment to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.date ||
      !formData.time ||
      !formData.reason
    ) {
      alert("Please fill out all fields.");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/patients/${patientId}/appointments`,
        formData
      );

      // ✅ Add new appointment from backend response
      setAppointments([...appointments, res.data]);
      setFormData({ name: "", date: "", time: "", reason: "" });
      setShowForm(false);
    } catch (error) {
      console.error("Error creating appointment:", error);
      alert("Failed to create appointment. Please try again.");
    }
  };

  return (
    <div className="patient-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">🧑‍⚕️ MedTrack</div>
        <nav>
          <ul>
            <li className="active">Dashboard</li>
            <li>My Appointments</li>
            <li>Doctors</li>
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
            <h2>Your Appointments</h2>
            <button className="add-btn" onClick={() => setShowForm(true)}>
              <PlusCircle size={16} /> Add Appointment
            </button>
          </div>

          {appointments.length === 0 ? (
            <p className="empty">You have no appointments yet.</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appt, index) => (
                    <tr key={index}>
                      <td>{appt.name}</td>
                      <td>{appt.date}</td>
                      <td>{appt.time}</td>
                      <td>{appt.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add Appointment</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />
              <input
                type="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
              />
              <textarea
                placeholder="Reason for appointment"
                value={formData.reason}
                onChange={(e) =>
                  setFormData({ ...formData, reason: e.target.value })
                }
              />
              <div className="modal-buttons">
                <button
                  type="button"
                  className="cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="save">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;
