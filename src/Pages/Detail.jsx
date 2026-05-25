import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Detail() {
  const [product, setProduct] = useState([])
  const { id } = useParams()

  useEffect(() => {
    fetch(`https://backend-crud-one.vercel.app/product/${id}`)
      .then(re => re.json())
      .then(data => setProduct(data))
  })
  return (
    <div className='container-fluid d-flex justify-content-center'>
      <div className='row'>
        <div className='card ' style={{ width: '500px' }}>
          <img src={product.image} alt="img" className='card-img-top '
            style={{ height: '450px', objectFit: 'fill' }} />
          <div className='card-body'>
            <h2>{product.name}</h2>
            <p><b>Release Date :</b> {product.releasedate}</p>
            <p><b>Director :</b> {product.director}</p>
            <p><b>Description :</b> {product.description}</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Detail