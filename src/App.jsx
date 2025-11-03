import Footer from "./components/Footer";
import Header from "./components/Header";
import PersonList from "./components/PersonList";
import { employees } from "./data";
import * as styles from "./index.css";

function App() {
  return (
    <div>
      <Header />
      <main>
        <div>
          <h1 className={styles.h1}>Employee Information</h1>
          <PersonList employees={employees} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
