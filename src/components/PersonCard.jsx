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
}) {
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
          <p className={styles.dataItem}>
            <span className={styles.dataLabel}>Department:</span> {department}
          </p>
          <p className={styles.dataItem}>
            <span className={styles.dataLabel}>Location:</span> {location}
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
        </div>
        <div className={styles.cardImage}>
          <div className={styles.profileIcon}>{getInitials(name)}</div>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <a href="#" className={styles.footerLink}>
          Promote
        </a>
        <a href="#" className={styles.footerLink}>
          See details
        </a>
        <a href="#" className={styles.footerLink}>
          Edit
        </a>
      </div>
    </div>
  );
}

export default PersonCard;
