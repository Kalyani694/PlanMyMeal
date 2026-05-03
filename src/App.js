import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import SummerMeal from "./components/Summer/SummerMeal";
import MansoonMeal from "./components/Mansoon/MansoonMeal";
import WinterMeal from "./components/Winter/WinterMeal";
import Navbar from "./components/Navbar/Navbar";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/summer" element={<SummerMeal />} />
        <Route path="/monsoon" element={<MansoonMeal />} />
        <Route path="/winter" element={<WinterMeal/>} />
      </Routes>
    </Router>
  );
}

export default App;