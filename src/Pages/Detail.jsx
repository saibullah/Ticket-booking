import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CartContext } from '../Component/CardContext'
import '../Detail.css'
function Detail() {
  const [product, setProduct] = useState([])
  const { id } = useParams()
  const { Add } = useContext(CartContext);
const navigate = useNavigate()
  useEffect(() => {
    fetch(`https://backend-crud-one.vercel.app/product/${id}`)
      .then(re => re.json())
      .then(data => setProduct(data))
  })
  return (
    <div className="detail-page">

  <div className="container py-5">

    <div className="row justify-content-center">

      <div className="col-lg-10">

        <div className="card detail-card shadow-lg border-0">

          <div className="row g-0">

            {/* Movie Poster */}
            <div className="col-md-5">
              <img
                src={product.image}
                alt={product.name}
                className="detail-image"
              />
            </div>

            {/* Movie Details */}
            <div className="col-md-7">

              <div className="card-body p-5">

                <h1 className="fw-bold mb-3">
                  {product.name}
                </h1>

                <span className="badge bg-primary fs-6 mb-4">
                  🎟️ ${product.ticketprice}
                </span>

                <p>
                  <strong>📅 Release Date:</strong><br />
                  {product.releasedate}
                </p>

                <p>
                  <strong>🎬 Director:</strong><br />
                  {product.director}
                </p>

                <p>
                  <strong>📝 Description</strong>
                </p>

                <p className="text-muted">
                  {product.description}
                </p>

                <div className="mt-4">

                  <button
                    className="btn btn-primary me-3 px-4"
                    onClick={() => Add(product)}
                  >
                    🛒 Add to Cart
                  </button>

                  <button
                    className="btn btn-outline-dark px-4"
                    onClick={() => navigate(-1)}
                  >
                    ← Back
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</div>
  )
}

export default Detail