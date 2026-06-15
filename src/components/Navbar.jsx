import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div>
          <p className="navbar-kicker">MERN CRUD</p>
          <h1 className="navbar-title">Product Inventory</h1>
        </div>
        <nav className="navbar-links">
          <Link to="/add" className="navbar-link">Add Product</Link>
          <Link to="/show" className="navbar-link">View Inventory</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
