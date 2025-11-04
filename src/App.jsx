import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Courses from "./pages/Courses";
import Footer from "./components/Footer";
import VolunteerForm from "./pages/VolunteerForm";
import Donate from "./pages/Donate";
import OurPrograms from "./pages/OurPrograms";

const App = () => {
  return (
    <div>
      <div className="max-w-[1600px] mx-auto">
        <Navbar />
        <div>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/course" element={<Courses />}></Route>
            <Route path="/about" element={<AboutUs />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
            <Route path="/donate" element={<Donate />}></Route>
            <Route path="/ourprograms" element={<OurPrograms />}></Route>
            <Route path="/join" element={<VolunteerForm />}></Route>
          </Routes>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default App;
