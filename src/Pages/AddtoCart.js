import React, { useContext } from 'react';
import { CartContext } from '../Component/CardContext';
import Navbar from '../Component/Navbar';
import '../Addtocart.css'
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

     <div className="cart-page">
  <Navbar />
  <div className="container py-5">
    <div className="text-center mb-5">
      <h1 className="fw-bold">🛒 My Cart</h1>
      <p className="text-muted">
        Review your selected movie tickets
      </p>
    </div>
    <div className="row g-4">
      {cart.map((item, index) => (
        <div className="col-lg-4 col-md-6" key={index}>
          <div className="card cart-card border-0 shadow">
            <img
              src={item.image}
              className="cart-image"
              alt={item.name}
            />
            <div className="card-body">
              <h4 className="fw-bold">{item.name}</h4>
              <p className="text-muted">
                {item.title}
              </p>
              <h5 className="text-primary">
                ₹{item.ticketprice}
              </h5>
              <div className="quantity-box my-4">
                <button
                  className="btn btn-danger"
                  onClick={() => decrease(item._id)}
                >
                  −
                </button>
                <span className="mx-4 fw-bold fs-4">
                  {item.quantity}
                </span>
                <button
                  className="btn btn-success"
                  onClick={() => increase(item._id)}
                >
                  +
                </button>
              </div>
              <h5>
                Total :
                <span className="text-success">
                  ₹{item.ticketprice * item.quantity}
                </span>
              </h5>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="summary-card mt-5">
      <h3>Total Amount</h3>
      <h1 className="text-success">
        ₹{totalPrice}
      </h1>
      <button className="btn btn-primary btn-lg mt-3">
        Proceed to Checkout
      </button>
    </div>
  </div>
</div>
    
  );
}

export default AddtoCart;