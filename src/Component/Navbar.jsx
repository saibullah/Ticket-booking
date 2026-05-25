import { Link } from 'react-router-dom'
import React, { useContext } from 'react'
// import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from './CardContext';
import '../Pages/style.css'
import { FaCartPlus } from "react-icons/fa"; // Font Awesome Add to Cart
// import { MdAddShoppingCart } from "react-icons/md";



function Navbar() {

  const { cart } = useContext(CartContext);
  const count = cart.length


  return (
    <div className='naw bg-dark text-light'>
      <nav className='navbar navbar-expand'>
        <h2 className='d-flex'>Logo</h2>
        <ul className='navbar-nav ms-auto'>
          <li className='nav-item'> <Link to="/home" className='nav-link'>Home</Link></li>
          <li className='nav-item'><Link to="/contact" className='nav-link'>Contact</Link></li>
          <li className='nav-item'> <Link to="/about-us" className='nav-link'>About us</Link></li>
          <li className='nav-item'><Link to="/add-to-card" className='nav-link'><button className='btn bg-primary'> 
          <span className='badge bg-dark'>  <FaCartPlus /> {count}</span></button></Link> </li>

        </ul>
      </nav>
      
    </div>
  )
}

export default Navbar