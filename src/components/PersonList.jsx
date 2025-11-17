import PersonCard from "./PersonCard";
import styles from "./PersonList.module.css";

function PersonList({ employees, onUpdateEmployee }) {
  return (
    <div className={styles.listContainer}>
      {employees.map((employee) => (
        <PersonCard
          key={employee.id}
          {...employee}
          onUpdateEmployee={onUpdateEmployee}
        />
      ))}
    </div>
  );
}

export default PersonList;

