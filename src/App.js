import react from "react";
import TopBar from "./components/topbar/TopBar";
import Home from "./components/screens/homescreen/Home";
import Details from "./components/screens/listingDetail/Details";


function App() {
  return (
    <div>
    <TopBar />
    {/* <Home /> */}
    <Details />
    </div>
  );
}

export default App;
