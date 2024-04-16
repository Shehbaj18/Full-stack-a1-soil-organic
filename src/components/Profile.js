// Profile.js
import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import "./profile.css";
import MealPlan from "./MealPlan"; // Import MealPlan component

function Profile() {
  const [userData, setUserData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const history = useHistory();

  useEffect(() => {
    const storedUserData = localStorage.getItem("userData");
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    }
  }, []);

  const handleEdit = () => {
    setEditMode(true);
    setEditData({
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      age: userData.age,
      weight: userData.weight,
      height: userData.height,
      activityLevel: userData.activityLevel,
      dietaryPreferences: userData.dietaryPreferences,
      healthGoals: userData.healthGoals,
      joinDate: userData.joinDate,
      password: userData.password // Retain password in editData but exclude it from the form
    });
    setSuccessMessage("");
  };

  const handleDelete = () => {
    localStorage.removeItem("userData");
    setUserData(null);
    setSuccessMessage("User deleted successfully.");
  };

  const handleSaveEdit = () => {
    localStorage.setItem("userData", JSON.stringify(editData));
    setUserData(editData);
    setEditMode(false);
    setSuccessMessage("Profile updated successfully.");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleLogout = () => {
    history.push("/login");
  };

  return (
    <div className="container">
      <h2 className="mt-4">Profile</h2>
      {successMessage && <div className="alert alert-success">{successMessage}</div>}
      {userData ? (
        <div className="profile">
          {editMode ? (
            <div>
              <form onSubmit={handleSaveEdit}>
                <div className="form-group">
                  <label>Name:</label>
                  <input type="text" className="form-control" name="name" value={editData.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input type="email" className="form-control" name="email" value={editData.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Phone:</label>
                  <input type="tel" className="form-control" name="phone" value={editData.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Age:</label>
                  <input type="number" className="form-control" name="age" value={editData.age} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Weight (kg):</label>
                  <input type="number" className="form-control" name="weight" value={editData.weight} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Height (cm):</label>
                  <input type="number" className="form-control" name="height" value={editData.height} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Activity Level:</label>
                  <select className="form-control" name="activityLevel" value={editData.activityLevel} onChange={handleChange}>
                    <option value="sedentary">Sedentary</option>
                    <option value="moderate">Moderate</option>
                    <option value="active">Active</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Dietary Preferences:</label>
                  <input type="text" className="form-control" name="dietaryPreferences" value={editData.dietaryPreferences} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Health Goals:</label>
                  <input type="text" className="form-control" name="healthGoals" value={editData.healthGoals} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-primary">Save</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditMode(false)}>Cancel</button>
              </form>
            </div>
          ) : (
            <div>
              <p><strong>Name:</strong> {userData.name}</p>
              <p><strong>Email:</strong> {userData.email}</p>
              <p><strong>Phone:</strong> {userData.phone}</p>
              <p><strong>Date of Joining:</strong> {new Date(userData.joinDate).toLocaleString()}</p>
              <button className="btn btn-primary" onClick={handleEdit}>Edit</button>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          )}
          <button className="btn btn-warning" onClick={handleLogout}>Logout</button>
          <MealPlan />
        </div>
      ) : (
        <p>No user data found.</p>
      )}
    </div>
  );
}

export default Profile;
