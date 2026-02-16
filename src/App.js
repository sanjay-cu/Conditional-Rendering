import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Exp31 from "./Exp31";
import Exp32 from "./Exp32";
import Exp33 from "./Exp33";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#ddd" }}>
        <Link to="/" style={{ margin: "10px" }}>Product Card</Link>
        <Link to="/library" style={{ margin: "10px" }}>Library</Link>
        <Link to="/person" style={{ margin: "10px" }}>Person Hierarchy</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Exp31 />} />
        <Route path="/library" element={<Exp32 />} />
        <Route path="/person" element={<Exp33 />} />
      </Routes>
    </Router>
  );
}

export default App;