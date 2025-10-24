import Footer from "./components/Footer";
import Header from "./components/Header";
import Person from "./components/Person";
import * as styles from "./index.css";

function App() {
  // Sample person data
  const samplePerson = {
    name: "John Smith",
    title: "Senior Software Engineer",
    salary: 7000,
    phone: "(555) 123-4567",
    email: "john.smith@company.com",
    animal: "Golden Retriever",
  };

  return (
    <div>
      <Header />
      <main>
        <div>
          <h1 className={styles.h1}>Employee Information</h1>
          <div>
            <Person {...samplePerson} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
