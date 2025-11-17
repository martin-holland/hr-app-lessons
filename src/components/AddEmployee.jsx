import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import * as styles from "../index.css";

function AddEmployee({ onAddEmployee }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    salary: "",
    phone: "",
    email: "",
    animal: "",
    startDate: "",
    location: "",
    department: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newEmployee = {
      name: formData.name,
      title: formData.title,
      salary: Number(formData.salary),
      phone: formData.phone,
      email: formData.email,
      animal: formData.animal,
      startDate: formData.startDate,
      location: formData.location,
      department: formData.department,
      skills: formData.skills.split(",").map((skill) => skill.trim()),
    };
    try {
      const response = await axios.post(
        "http://localhost:3001/employees",
        newEmployee
      );
      onAddEmployee(response.data);
      navigate("/");
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  return (
    <div>
      <h1 className={styles.h1}>Add New Employee</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "2rem",
          maxWidth: "600px",
          margin: "0 auto",
          color: "var(--light-color)",
        }}
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="name"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="title"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Title:
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="salary"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Salary:
          </label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="phone"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Phone:
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="email"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="animal"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Animal:
          </label>
          <input
            type="text"
            id="animal"
            name="animal"
            value={formData.animal}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="startDate"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Start Date:
          </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="location"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Location:
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="department"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Department:
          </label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="skills"
            style={{ display: "block", marginBottom: "0.5rem" }}
          >
            Skills (comma-separated):
          </label>
          <input
            type="text"
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            required
            placeholder="e.g., React, JavaScript, Node.js"
            style={{
              width: "100%",
              padding: "0.75rem",
              fontSize: "1rem",
              borderRadius: "4px",
              border: "1px solid var(--light-grey)",
              backgroundColor: "var(--dark-color)",
              color: "var(--light-color)",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "0.75rem 2rem",
            fontSize: "1rem",
            backgroundColor: "var(--highlight-color)",
            color: "var(--dark-color)",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Add Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;

