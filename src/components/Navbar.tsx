import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <strong>Winshley.dev</strong>
      <div>
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active-link" : "")}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "active-link" : "")}>
          About
        </NavLink>
        <NavLink to="/projects" className={({ isActive }) => (isActive ? "active-link" : "")}>
          Projects
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "active-link" : "")}>
          Contact
        </NavLink>
        <NavLink to="/guestbook" className={({ isActive }) => (isActive ? "active-link" : "")}>
          Guestbook
        </NavLink>
      </div>
    </nav>
  );
}