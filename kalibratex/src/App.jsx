import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home          from "./pages/Home";
import Gallery       from "./pages/Gallery";
import ProjectDetail from "./pages/ProjectDetail";
import Contact       from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/gallery"       element={<Gallery />} />
        <Route path="/portfolio/:id" element={<ProjectDetail />} />
        <Route path="/contact"       element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
