import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
// import Detail from './Detail';
import { CartContext } from './CardContext';
import { Navigate } from "react-router-dom";

function Card() {
  const [products, setProduct] = useState([]);
  const navigate = useNavigate();
  const { setCart } = useContext(CartContext);
  const [search, setSearch] = useState("");
  // const [selectedCat ,setSelectedCat] = useState("all");

  const [price, setPrice] = useState("");
  const filteredProduct = products.filter((prod) => {

    if (price === "low" && prod.ticketprice > 150) {
      return false;
    }
    if (price === "medium" &&
      (prod.ticketprice < 151 || prod.ticketprice >= 200)) {
      return false;
    }
    if (price === "high" && prod.ticketprice < 200) {
      return false;
    }
    const matchSearch =
      prod.name.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });
  
  useEffect(() => {
    fetch('https://backend-crud-one.vercel.app/product')
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [])
  function Add(product) {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item._id === product._id
      );
      if (existing) {
        return prev.map((item) => {
          if (item._id === product._id) {
            return {
              ...item,
              quantity: item.quantity + 1
            };
          }
          return item;
        });
      }
      return [
        ...prev,
        {
          ...product,
          quantity: 1
        }
      ];

    });
  }
    const isLogin = localStorage.getItem("login");

  if (!isLogin) {
    return <Navigate to="/" />;
  }
  return (
    <div className='container-fluid mt-3'>
      <div className='row g-3'>
        <div className=''>
          
          <input
            type="text"
            className="form-control mb-3 col-sm-6"
            placeholder="Search products"
            onChange={(item) => setSearch(item.target.value)}
          />

          <select onChange={(e) => setPrice(e.target.value)} className='btn mb-3 bg-dark text-light' >

            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">high</option>
          </select>
        </div>
        {filteredProduct.map((product) => {
          return (
            <div className=' col-sm-12 col-md-6 col-lg-4 col-xl-3' key={product._id} >
              <div >
                <div className='card'>
                  <img src={product.image} alt="img" style={{ height: '450px', objectFit: 'fill' }} />
                  <div className='card-body'>
                    <h4>{product.name}</h4>
                    <p className='mb-1'>{product.title}</p>
                    <p>Releasedate: {product.releasedate}</p>
                    <p><b>Price : ${product.ticketprice}</b></p>
                    <div className='text-center'>
                      <button className='btn bg-primary text-light m-3' onClick={() => Add(product)}>Add to cart</button>
                      <button className='btn bg-success m-3 ' onClick={() => navigate(`/detail/${product._id}`)}>Detail</button></div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Card