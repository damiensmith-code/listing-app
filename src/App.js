import react from "react";
import TopBar from "./components/topbar/TopBar";
import Home from "./components/screens/homescreen/Home";
import Details from "./components/screens/listingDetail/Details";
import CreateListing from "./components/screens/create-listing/CreateListing";


import { BrowserRouter as Router, Routes, Route  } from "react-router-dom";

function App() {
  return (
    <Router>
      <div>
        <TopBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail" element={<Details />} />
          <Route path="/create" element={<CreateListing />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
