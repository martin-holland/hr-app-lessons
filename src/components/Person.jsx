import styles from "./Person.module.css";

function Person({ name, title, salary, phone, email, animal }) {
  return (
    <div className={`${styles.card} ${styles.default}`}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardName}>{name}</h3>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.cardData}>
          <p>Name: {name}</p>
          <p>Title: {title}</p>
          <p>Email: {email}</p>
          <p>Phone: {phone}</p>
          <p>Animal: {animal}</p>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <p>{salary?.toLocaleString()} €</p>
      </div>
    </div>
  );
}

export default Person;
