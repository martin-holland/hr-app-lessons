import { useState } from "react";
import axios from "axios";
import styles from "./PersonCard.module.css";

// Function to map animal names to emojis
function getAnimalEmoji(animal) {
  const animalEmojis = {
    Owl: "🦉",
    Dog: "🐕",
    Cat: "🐱",
    Rabbit: "🐰",
    Bear: "🐻",
    Fox: "🦊",
    Tiger: "🐅",
    Lion: "🦁",
    Panda: "🐼",
    Elephant: "🐘",
    Dolphin: "🐬",
    Whale: "🐋",
    Eagle: "🦅",
    Horse: "🐴",
    Deer: "🦌",
  };
  return animalEmojis[animal] || "🐾";
}

// Function to calculate years worked
function calculateYears(startDate) {
  const start = new Date(startDate);
  const now = new Date();
  const years = (now - start) / (1000 * 60 * 60 * 24 * 365.25);
  return years;
}

function PersonCard({
  id,
  name,
  title,
  salary,
  phone,
  email,
  animal,
  startDate,
  location,
  department,
  skills,
  onUpdateEmployee,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    salary: salary,
    location: location,
    department: department,
    skills: Array.isArray(skills) ? skills.join(", ") : "",
  });
  const [saveMessage, setSaveMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const yearsWorked = calculateYears(startDate);
  const yearsRounded = Math.floor(yearsWorked);
  const isMilestone = yearsRounded > 0 && yearsRounded % 5 === 0;
  const isProbation = yearsWorked < 0.5;

  // Generate initials for profile icon
  const getInitials = (name) => {
    const parts = name.split(" ");
    return parts
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      salary: salary,
      location: location,
      department: department,
      skills: Array.isArray(skills) ? skills.join(", ") : "",
    });
    setSaveMessage("");
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      salary: salary,
      location: location,
      department: department,
      skills: Array.isArray(skills) ? skills.join(", ") : "",
    });
    setSaveMessage("");
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatedEmployee = {
        salary: Number(editData.salary),
        location: editData.location,
        department: editData.department,
        skills: editData.skills.split(",").map((skill) => skill.trim()),
      };

      const response = await axios.patch(
        `http://localhost:3001/employees/${id}`,
        updatedEmployee
      );

      onUpdateEmployee(response.data);
      setIsEditing(false);
      setSaveMessage("Changes saved!");
      setTimeout(() => setSaveMessage(""), 2000);
    } catch (error) {
      console.error("Error updating employee:", error);
      setSaveMessage("Error saving changes");
      setTimeout(() => setSaveMessage(""), 2000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={`${styles.card} ${isMilestone ? styles.milestone : ""}`}>
      {isMilestone && (
        <div className={styles.recognitionBadge}>
          <span className={styles.badgeIcon}>🎉</span>
          <span className={styles.badgeText}>
            Schedule recognition meeting.
          </span>
        </div>
      )}
      <div className={styles.cardHeader}>
        <h3 className={styles.cardName}>{name.toUpperCase()}</h3>
        <p className={styles.cardTitle}>{title}</p>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.cardData}>
          {isEditing ? (
            <>
              <div className={styles.dataItem}>
                <label className={styles.dataLabel}>Department:</label>
                <input
                  type="text"
                  name="department"
                  value={editData.department}
                  onChange={handleChange}
                  className={styles.editInput}
                />
              </div>
              <div className={styles.dataItem}>
                <label className={styles.dataLabel}>Location:</label>
                <input
                  type="text"
                  name="location"
                  value={editData.location}
                  onChange={handleChange}
                  className={styles.editInput}
                />
              </div>
              <div className={styles.dataItem}>
                <label className={styles.dataLabel}>Salary:</label>
                <input
                  type="number"
                  name="salary"
                  value={editData.salary}
                  onChange={handleChange}
                  className={styles.editInput}
                />
              </div>
              <div className={styles.dataItem}>
                <label className={styles.dataLabel}>Skills (comma-separated):</label>
                <input
                  type="text"
                  name="skills"
                  value={editData.skills}
                  onChange={handleChange}
                  className={styles.editInput}
                  placeholder="e.g., React, JavaScript"
                />
              </div>
            </>
          ) : (
            <>
              <p className={styles.dataItem}>
                <span className={styles.dataLabel}>Department:</span> {department}
              </p>
              <p className={styles.dataItem}>
                <span className={styles.dataLabel}>Location:</span> {location}
              </p>
              <p className={styles.dataItem}>
                <span className={styles.dataLabel}>Salary:</span> €{salary}
              </p>
              <p className={styles.dataItem}>
                <span className={styles.dataLabel}>Skills:</span>{" "}
                {Array.isArray(skills) ? skills.join(", ") : ""}
              </p>
              <p className={styles.dataItem}>
                <span className={styles.dataLabel}>Years:</span> {yearsRounded}{" "}
                years in company ({startDate})
              </p>
              <p className={styles.dataItem}>
                <span className={styles.dataLabel}>Animal:</span>{" "}
                {getAnimalEmoji(animal)} {animal}
              </p>
              {isProbation && (
                <p className={styles.reminder}>
                  🔔 Schedule probation review.
                </p>
              )}
            </>
          )}
          {saveMessage && (
            <p className={styles.saveMessage}>{saveMessage}</p>
          )}
        </div>
        <div className={styles.cardImage}>
          <div className={styles.profileIcon}>{getInitials(name)}</div>
        </div>
      </div>

      <div className={styles.cardFooter}>
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={styles.saveButton}
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
            <button
              onClick={handleCancel}
              className={styles.cancelButton}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <a href="#" className={styles.footerLink}>
              Promote
            </a>
            <a href="#" className={styles.footerLink}>
              See details
            </a>
            <button
              onClick={handleEdit}
              className={styles.editButton}
            >
              Edit
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PersonCard;
