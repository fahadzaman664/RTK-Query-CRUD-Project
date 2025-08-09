
import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Read from "./components/read";
import CreateStudent from "./components/CreateStudent";
function App() {
  return (
    <>
      <Router>
        <Navbar />
        <ToastContainer />

        <Routes>
          <Route path="/" element={<Read />}></Route>

          <Route path="/createstudent" element={<CreateStudent />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
