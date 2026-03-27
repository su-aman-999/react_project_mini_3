import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";
import Home from "./components/Home";
import Contact from "./components/Contact";
import DashBoard from "./components/DashBoard";
import Details from "./components/Details";
import { Name, Age, Zero } from "./components/Details";
import Github from "./components/Github";
import User from "./components/User";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" className="px-4">
          Home
        </NavLink>
        <Link to="/Contact" className="px-4">
          Contact
        </Link>
        <Link to="/DashBoard" className="px-4">
          DashBoard
        </Link>
        <Link to="/Details" className="px-4">
          Details
        </Link>
        <Link to="/Github" className="px-4">
          GitHub
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/Contact" element={<Contact />}></Route>
        <Route path="/DashBoard" element={<DashBoard />}></Route>

        <Route path="/Details" element={<Details />}>
          <Route index element={<Zero />}></Route>
          <Route path="name" element={<Name />}></Route>
          <Route path="age" element={<Age />}></Route>
        </Route>

        <Route path="/Github" element={<Github />}></Route>
        <Route path="/User/:id" element={<User />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
