import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useGetProductDetailsQuery } from '../../redux/api/productsApi'

const ViewProduct = () => {
  const { id } = useParams()
  // console.log("productId:", id)
  const { isLoading, error, data } = useGetProductDetailsQuery(id)
  // console.log("productData:", data)
  if (isLoading) return <h1>Loading</h1>
  if (error) return <h1>Error: {error.message}</h1>
  const product = data?.products || {}
  return (
    <div className='container' >
      <div className='row d-flex vh-100 justify-content-center align-items-center'>
        <div className='col-8'>
          <div className='card p-3'>
            <div className='card-body'>
              <label className='d-flex text-align-center'><strong className='me-2'>User Name:</strong><p>{product.user.name}</p> </label>
              <label className='d-flex text-align-center'><strong className='me-2'>Product Name:</strong><p>{product.name}</p> </label>
              <label className='d-flex text-align-center'><strong className='me-2'>Description:</strong><p>{product.description}</p> </label>
              <label className='d-flex text-align-center'><strong className='me-2'>Price:</strong><p>{product.price}</p> </label>
              <label className='d-flex text-align-center'><strong className='me-2'>Category:</strong><p>{product.category}</p> </label>
              <label className='d-flex text-align-center'><strong className='me-2'>Stock:</strong><p>{product.stock}</p> </label>
              <label className='d-flex text-align-center'><strong className='me-2'>Seller:</strong><p>{product.seller}</p> </label>
              <div>
                <Link to="/user/dashboard">
                  <i className="fa-solid fa-delete-left fs-1"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewProduct