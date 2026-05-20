import React, { useState } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(false);

  const [fitness, setFitness] = useState({
    name: "Profile",
    workout: "Cardio",
    duration: "30",
    image: "data:image/jpeg;base64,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",
  });

  const [formData, setFormData] = useState({
    name: "",
    workout: "",
    duration: "",
    intensity: "",
    goal: "",
    calories: "",
  });

  const displayFitness = {
    ...fitness,
    intensity: fitness.intensity || "Medium",
    goal: fitness.goal || "General Fitness",
    calories: fitness.calories || "220",
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.workout || !formData.duration || !formData.intensity || !formData.goal || !formData.calories) {
      alert("Please fill all fields");
      return;
    }

    if (isNaN(formData.duration) || Number(formData.duration) <= 0) {
      alert("Duration must be a number greater than 0");
      return;
    }

    if (isNaN(formData.calories) || Number(formData.calories) <= 0) {
      alert("Calories must be a number greater than 0");
      return;
    }

    setFitness((prev) => ({
      ...formData,
      image: prev.image,
    }));
    setShowModal(false);

    setFormData({
      name: "",
      workout: "",
      duration: "",
      intensity: "",
      goal: "",
      calories: "",
    });
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-top">
          <img src={fitness.image} alt="profile" className="image" />
          <div className="title-wrap">
            <p className="tag">Workout Profile</p>
            <h2>{fitness.name}</h2>
            <p className="goal">Goal: {displayFitness.goal}</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-item">
            <span>Workout</span>
            <strong>{fitness.workout}</strong>
          </div>
          <div className="stat-item">
            <span>Duration</span>
            <strong>{fitness.duration} mins</strong>
          </div>
          <div className="stat-item">
            <span>Intensity</span>
            <strong>{displayFitness.intensity}</strong>
          </div>
          <div className="stat-item">
            <span>Calories</span>
            <strong>{displayFitness.calories} kcal</strong>
          </div>
        </div>

        <button className="primary-btn" onClick={() => setShowModal(true)}>
          Log Workout
        </button>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Log Workout</h3>
            <form onSubmit={handleSubmit}>
              <div className="field-row">
                <label htmlFor="name">User Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field-row">
                <label htmlFor="workout">Workout Type</label>
                <select
                  id="workout"
                  name="workout"
                  value={formData.workout}
                  onChange={handleChange}
                >
                  <option value="">Select Workout</option>
                  <option value="Cardio">Cardio</option>
                  <option value="Strength">Strength</option>
                  <option value="Yoga">Yoga</option>
                  <option value="HIIT">HIIT</option>
                </select>
              </div>

              <div className="field-row">
                <label htmlFor="duration">Duration (mins)</label>
                <input
                  id="duration"
                  type="number"
                  name="duration"
                  placeholder="Duration in minutes"
                  value={formData.duration}
                  onChange={handleChange}
                />
              </div>

              <div className="field-row">
                <label htmlFor="intensity">Intensity</label>
                <select
                  id="intensity"
                  name="intensity"
                  value={formData.intensity}
                  onChange={handleChange}
                >
                  <option value="">Select Intensity</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="field-row">
                <label htmlFor="goal">Goal</label>
                <input
                  id="goal"
                  type="text"
                  name="goal"
                  placeholder="Ex: Build stamina"
                  value={formData.goal}
                  onChange={handleChange}
                />
              </div>

              <div className="field-row">
                <label htmlFor="calories">Calories Burned</label>
                <input
                  id="calories"
                  type="number"
                  name="calories"
                  placeholder="Calories burned"
                  value={formData.calories}
                  onChange={handleChange}
                />
              </div>

              <div className="modal-buttons">
                <button
                  className="secondary-btn"
                  type="button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button className="primary-btn" type="submit">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;