import { NavLink } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="app">
      <header className="topbar">
        <h1 className="logo">Contacts – Project 3</h1>

        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Contacts
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>
            Admin
          </NavLink>
        </nav>
      </header>

      <main className="container">{children}</main>

      <footer className="footer">
        <small>Frontend calls your Project 2 REST API (no DB access from React).</small>
      </footer>
    </div>
  );
}
