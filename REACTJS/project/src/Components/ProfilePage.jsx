import React from "react";
import "./Profile.css";

export default function ProfilePage() {
  const user = {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+91 9876543210",
    address: "123, Main Street, Lucknow, India",
    image: "https://via.placeholder.com/150",
    favDishes: ["Pizza", "Burger", "Pasta"]
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* Profile Image */}
        <div className="profile-header">
          <img src={user.image} alt="Profile" className="profile-img" />
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>

        {/* Info */}
        <div className="profile-details">
          <h3>Contact Info</h3>
          <p><b>Phone:</b> {user.phone}</p>
          <p><b>Address:</b> {user.address}</p>
        </div>

        {/* Favorites */}
        <div className="profile-fav">
          <h3>Favorite Dishes</h3>
          <ul>
            {user.favDishes.map((dish, index) => (
              <li key={index}>{dish}</li>
            ))}
          </ul>
        </div>

        <button className="btn">Edit Profile</button>
      </div>
    </div>
  );
}