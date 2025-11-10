import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <Link to="/">
        <h1>HR Management System</h1>
      </Link>
      <nav>
        <Link to="/">Employees</Link>
        <Link to="/add">Add Employee</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;
