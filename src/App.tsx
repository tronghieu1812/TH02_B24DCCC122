import {Route, BrowserRouter as Router, Routes} from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar";
import Bai1 from "./Bai1";
import StudentDetail from "./Bai2/StudentDetail";
import StudentList from "./Bai2/StudentList";
import Bai3 from "./Bai3";
export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/bai1" element={<Bai1 />} />
          <Route path="/bai2" element={<StudentList />} />
          <Route path="/bai2/:id" element={<StudentDetail />} />
          <Route path="/bai3" element={<Bai3 />} />
        </Routes>
      </div>
    </Router>
  );
}
