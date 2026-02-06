import React from "react";

const Profile = () => {
  // TEMP data (replace with auth context later)
  const user = {
    name: "Demo User",
    email: "demo@gmail.com",
    role: "Student",
  };

  return (
    <div className="profile">
      <div className="profile-card">
        <h2>My Profile</h2>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>
    </div>
  );
};

export default Profile;
