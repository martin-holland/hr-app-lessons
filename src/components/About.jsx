import * as styles from "../index.css";

function About() {
  return (
    <div>
      <h1 className={styles.h1}>About HR Management System</h1>
      <div style={{ padding: "2rem", color: "var(--light-color)" }}>
        <p style={{ marginBottom: "1rem", lineHeight: "1.8" }}>
          Welcome to the HR Management System, a comprehensive solution for
          managing your organization's human resources.
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: "1.8" }}>
          Our system allows you to efficiently track employee information,
          including personal details, job titles, salaries, contact information,
          and skills. You can easily add new employees, view employee lists, and
          manage your workforce data.
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: "1.8" }}>
          Key features include employee profile management, department tracking,
          location-based organization, and skill inventory management.
        </p>
      </div>
    </div>
  );
}

export default About;
