import "./App.css";
import Home from "./Component/Home";
import Navbar from "./Component/Navbar";
import { Route, Routes } from "react-router-dom";
import Photo from "./Component/Photo";
import About from "./Component/About";
import ContactUs from "./Component/ContactUs";
import Footer from "./Component/Footer";
import JoinUs from "./Component/JoinUs";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/photo" element={<Photo />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/joinus" element = {<JoinUs />} />

      </Routes>
      <Footer/>
    </>
  );
}

export default App;
