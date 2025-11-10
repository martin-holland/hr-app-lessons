import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/About";
import AddEmployee from "./components/AddEmployee";
import Footer from "./components/Footer";
import Header from "./components/Header";
import PersonList from "./components/PersonList";
import { employees as initialEmployees } from "./data";
import * as styles from "./index.css";

function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  const handleAddEmployee = (newEmployee) => {
    setEmployees([...employees, newEmployee]);
  };

  return (
    <BrowserRouter>
      <div>
        <Header />
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <h1 className={styles.h1}>Employee Information</h1>
                  <PersonList employees={employees} />
                </div>
              }
            />
            <Route
              path="/add"
              element={<AddEmployee onAddEmployee={handleAddEmployee} />}
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
