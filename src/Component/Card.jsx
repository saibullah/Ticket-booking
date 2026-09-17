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
    <div className="product-page">

  <div className="container py-5">

    <div className="text-center mb-5">
      <h1 className="fw-bold">🎬 Movie Hub DVD Store</h1>
      <p className="text-muted">
        Book your favorite movie DVD instantly.
      </p>
    </div>

    <div className="row mb-4">

      <div className="col-md-8 mb-3">
        <input
          type="text"
          className="form-control search-box"
          placeholder="🔍 Search movies..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="col-md-4">
        <select
          className="form-select filter-box"
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="all">All Prices</option>
          <option value="low">Low Price</option>
          <option value="medium">Medium Price</option>
          <option value="high">High Price</option>
        </select>
      </div>
    </div>
    <div className="row g-4">

      {filteredProduct.map((product) => (

        <div
          className="col-sm-12 col-md-6 col-lg-4 col-xl-3"
          key={product._id}
        >

          <div className="card movie-card shadow border-0 h-100">

            <div className="image-box">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
              />

              <span className="price-tag">
                ${product.ticketprice}
              </span>
            </div>

            <div className="card-body">

              <h4 className="fw-bold">{product.name}</h4>

              <p className="text-muted mb-2">
                {product.title}
              </p>

              <p className="small text-secondary">
                📅 {product.releasedate}
              </p>

              <div className="d-grid gap-2 mt-4">

                <button
                  className="btn btn-primary premium-btn"
                  onClick={() => Add(product)}
                >
                  🛒 Add to Cart
                </button>

                <button
                  className="btn btn-outline-dark premium-btn"
                  onClick={() => navigate(`/detail/${product._id}`)}
                >
                  View Details
                </button>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>

</div>
  )
}

export default Card