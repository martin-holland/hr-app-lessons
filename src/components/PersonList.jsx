import PersonCard from "./PersonCard";
import styles from "./PersonList.module.css";

function PersonList({ employees }) {
  return (
    <div className={styles.listContainer}>
      {employees.map((employee) => (
        <PersonCard key={employee.id} {...employee} />
      ))}
    </div>
  );
}

export default PersonList;

