import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © 2024 WP25K. All rights reserved. <a href="#privacy">Privacy Policy</a>
      </p>
    </footer>
  );
}

export default Footer;
