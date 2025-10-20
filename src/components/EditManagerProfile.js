import React, { useState, useEffect } from "react";
import "./Profile.css";

export default function EditManagerProfile({ onClose, profileData }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    department: "",
    region: "",
  });

  useEffect(() => {
    if (profileData) setFormData(profileData);
  }, [profileData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // PUT request to update manager profile
    fetch("https://localhost:7086/api/manager/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to save profile");
        alert("Profile updated successfully!");
        onClose();
      })
      .catch((err) => alert(err.message));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Manager Profile</h2>
        <div className="edit-form">
          <div className="form-row">
            <label>Full Name</label>
            <input name="name" value={formData.name} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input name="email" value={formData.email} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>Phone</label>
            <input name="phone" value={formData.phone} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>Address</label>
            <input name="address" value={formData.address} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>Department</label>
            <input name="department" value={formData.department} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>Region</label>
            <input name="region" value={formData.region} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <button className="cancel-btn" onClick={onClose}>Cancel</button>
            <button className="save-btn" onClick={handleSave}>Save</button>
          </div>
        </div>
      </div>
    </div>
  );
}
