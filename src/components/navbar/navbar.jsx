import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "./navbar.css";
import logo from "../../assets/navbar/logo.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const location = useLocation();

  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setShowNavbar(
        currentScroll <= 80 || currentScroll < lastScroll.current
      );
      lastScroll.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const menuItems = [
    { name: "INICIO", path: "/" },
    { name: "INTERNET", path: "/internet" },
    { name: "TELEVISIÓN", path: "/television" },
    { name: "DESARROLLO DE SOFTWARE", path: "/software" },
    { name: "TRABAJA CON NOSOTROS", path: "/trabajaconnosotros" },
    { name: "CONTACTO", path: "/contacto" },
  ];

  return (
    <nav
      aria-label="Navegación principal"
      className={`navbar ${showNavbar || open ? "show" : "hide"} ${
        open ? "menu-open" : ""
      }`}
    >
      <div className="navbar-container">

        <div className="navbar-left">
          <Link to="/" aria-label="Ir al inicio">
            <img src={logo} alt="Logo" className="brand-logo" />
          </Link>
        </div>

        <button
          type="button"
          className={`menu-toggle ${open ? "active" : ""}`}
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <ul
          id="primary-navigation"
          className={`nav-links ${open ? "open" : ""}`}
        >
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={location.pathname === item.path ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              <Link
                to={item.path}
                aria-current={location.pathname === item.path ? "page" : undefined}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}