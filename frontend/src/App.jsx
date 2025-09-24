import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import Login from "./Login";
import Customer from "./Customer";
import Manager from "./Manager";
import Owner from "./Owner";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />{" "}
        <Route path="/Login" element={<Login />} />{" "}
        <Route path="/Customer" element={<Customer />} />{" "}
        <Route path="/Manager" element={<Manager />} />{" "}
        <Route path="/Owner" element={<Owner />} />{" "}
      </Routes>
    </Router>
  );
}

export default App;
