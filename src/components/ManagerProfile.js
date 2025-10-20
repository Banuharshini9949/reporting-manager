import React, { useState, useEffect } from "react";
import "./Profile.css";
import EditManagerProfile from "./EditManagerProfile"; // new modal

export default function ManagerProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    fetch("https://localhost:7086/api/manager/profile")
      .then((res) => res.json())
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading profile...</div>;
  if (!profile) return <div>Error loading profile</div>;

  return (
    <main className="profile-main">
      <div className="layout-content-container">
        <div className="profile-headers">
          <div className="profile-top">
            <div className="profile-info">
              <div
                className="profile-image"
                style={{
                  backgroundImage: `url("https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}")`,
                }}
              ></div>
              <div className="profile-text">
                <p className="profile-name">{profile.name}</p>
                <p className="profile-role">{profile.role}</p>
              </div>
            </div>
            <button className="edit-btn" onClick={() => setIsEditOpen(true)}>
              ✎ Edit Profile
            </button>
          </div>
        </div>

        <div className="info-grid-wrapper">
          <div className="info-card">
            <h2>Contact Information</h2>
            <div className="info-grid">
              <p className="label">Email</p>
              <p className="value">{profile.email}</p>
              <p className="label">Phone Number</p>
              <p className="value">{profile.phone}</p>
              <p className="label">Address</p>
              <p className="value">{profile.address}</p>
            </div>
          </div>

          <div className="info-card">
            <h2>Professional Information</h2>
            <div className="info-grid">
              <p className="label">Department</p>
              <p className="value">{profile.department}</p>
              <p className="label">Region</p>
              <p className="value">{profile.region}</p>
            </div>
          </div>
        </div>
      </div>

      {isEditOpen && (
        <EditManagerProfile
          profileData={profile}
          onClose={() => setIsEditOpen(false)}
        />
      )}
    </main>
  );
}
