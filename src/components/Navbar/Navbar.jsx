import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">
      <img src={logo} alt="Logo" className="logo" />
      </Link>
    </nav>
  );
};

export default Navbar;