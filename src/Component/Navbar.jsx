import { Link } from 'react-router-dom'
import React, { useContext } from 'react'
// import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from './CardContext';
import '../Pages/style.css'
import { FaCartPlus } from "react-icons/fa"; // Font Awesome Add to Cart
// import { MdAddShoppingCart } from "react-icons/md";
import '../Card.css'
import '../Navbar.css'



function Navbar() {

  const { cart } = useContext(CartContext);
  const count = cart.length


  return (
    
<div className="premium-navbar">
  <div className="container">
    <nav className="navbar navbar-expand-lg">
      <Link className="navbar-brand logo" to="/">
        🎬 MovieHub
      </Link>
      <button
        className="navbar-toggler bg-light"
        data-bs-toggle="collapse"
        data-bs-target="#menu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="menu">
        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item">
            <Link className="nav-link premium-link" to="/home">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link premium-link" to="/about-us">
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link premium-link" to="/contact">
              Contact
            </Link>
          </li>
          <li className="nav-item ms-3">
            <Link to="/add-to-card" className="text-decoration-none">
              <button className="btn cart-btn">
                <FaCartPlus size={22} />
                <span className="cart-count">
                  {count}
                </span>
              </button>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</div>
  )
}

export default Navbar