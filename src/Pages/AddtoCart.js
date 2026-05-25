import React, { useContext } from 'react';
import { CartContext } from '../Component/CardContext';
import Navbar from '../Component/Navbar';

function AddtoCart() {
  const { cart, setCart } = useContext(CartContext);
  const totalPrice = cart.reduce((acc, item) => {

    return acc + (item.ticketprice * item.quantity);

  }, 0);
  function increase(id) {
    setCart((prev) => {
      return prev.map((item) => {
        if (item._id === id) {
          return {
            ...item,
            quantity: item.quantity + 1
          };
        }
        return item;
      });
    });
  }
  function decrease(id) {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item._id === id) {
            return {
              ...item,
              quantity: item.quantity - 1
            };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  }
  return (
  
      <div className='container-fluid'>
       
        <div className='row g-3'>
           <Navbar />
          <h2>Your Cart</h2>
          {cart.map((item, index) => (
            <div key={index} className="card mb-3 p-3 col-sm-4">
              <img src={item.image} alt="loading" style={{ height: '450px', objectFit: 'fill' }} />

              <h4>{item.name}</h4>
              <p>{item.title}</p>
              <div className='d-flex  justify-content-center '>
                <button className="btn btn-danger m-2" onClick={() => decrease(item._id)} > Decrease </button>



                <button className="btn btn-success m-2" onClick={() => increase(item._id)}>Increase</button>
              </div>
              <h4>Quantity :{item.quantity}</h4>
              <p>Total: {item.ticketprice * item.quantity}</p>
            </div>
          )


          )}
        </div>
        <h3> Total Amount :{totalPrice}</h3>
      </div>
    
  );
}

export default AddtoCart;