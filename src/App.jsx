// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; 
import Header from './Components/Header/Header';
import Home from "./Components/Home";
import About from "./Components/About" 
import Kafolatlar from "./Components/Kafolatlar";
import Mahsulotlar from "./Components/Mahsulotlar";
import Footer from "./Components/Footer/Footer";
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/kafolatlar" element={<Kafolatlar />} />
        <Route path="/mahsulotlar" element={<Mahsulotlar />} />
        </Routes>
      <Footer />
    </Router>
  );
}

export default App;
