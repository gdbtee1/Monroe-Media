import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Shows from "./pages/Shows";
import BookUs from "./pages/BookUs";
import Casting from "./pages/Casting";
import MembersOnly from "./pages/MembersOnly";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/watch" element={<Watch />} />
      <Route path="/shows" element={<Shows />} />
      <Route path="/book-us" element={<BookUs />} />
      <Route path="/casting" element={<Casting />} />
      <Route path="/members-only" element={<MembersOnly />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;