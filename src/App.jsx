import "./App.css";
import NavBar from "./Components/Navbar/Navbar";
import Banner from "./Components/Banner/Banner";
import RowPost from "./Components/RowPost/RowPost";
import { orginals, actions,romance,horror } from "./urls";

function App() {
  return (
    <div>
      <NavBar />
      <Banner />
      <RowPost url={orginals} title="Netflix Orginals" />
      <RowPost url={actions} title="Action" isSmall />
      <RowPost url={horror} title="Horror" isSmall />
      <RowPost url={romance} title="Romance" isSmall />
    </div>
  );
}

export default App;
