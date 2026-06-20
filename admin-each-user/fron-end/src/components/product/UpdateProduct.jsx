import React, { useEffect, useState } from 'react'
import { useGetProductDetailsQuery, useUpdateProductMutation } from '../../redux/api/productsApi'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

const UpdateProduct = () => {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [stock, setStock] = useState("")
  const [seller, setSeller] = useState("")
  const [description, setDescription] = useState("")

  const { id } = useParams()
  const { data } = useGetProductDetailsQuery(id)
  const [updateProduct, { isLoading, error, isSuccess }] = useUpdateProductMutation()

  const product = data?.products || {}
  // console.log("product:", product)
  const navigate = useNavigate()
  // console.log("error", error)

  useEffect(() => {
    if (product) {
      setName(product.name)
      setPrice(product.price)
      setCategory(product.category)
      setStock(product.stock)
      setSeller(product.seller)
      setDescription(product.description)
    }
    if (error) {
      toast.error(error.data.message)
    }
    if (isSuccess) {
      toast.success("Product updated")
      navigate("/user/dashboard")
    }
  }, [error, isSuccess, product])
  const productData = { name, price, category, stock, seller, description }

  console.log("category:", category, productData)
  const submitHandler = (e) => {
    e.preventDefault()
    updateProduct({ id: id, body: productData })
  }
  if (isLoading) return <h1>Loading</h1>
  if (error) return <h1>Error: {error.message}</h1>
  return (
    <div className='container mx-auto' >
      <div className='row d-flex vh-100 justify-content-center align-items-center'>
        <div className='col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'>
          <div className='card p-3'>
            <div className='card-body'>
              <form onSubmit={submitHandler}>
                <div class="mb-3">
                  <label for="exampleInputEmail1" class="form-label">Product Name:</label>
                  <input type="text" class="form-control" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div class="mb-3">
                  <label for="exampleInputEmail1" class="form-label">Product Description:</label>
                  <textarea type="text" class="form-control" value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div class="mb-3">
                  <div className='row'>
                    <div className='col-12 col-sm-12 col-lg-6 '>
                      <label for="exampleInputPassword1" class="form-label">Price</label>
                      <input type="number" class="form-control" value={price} onChange={(e) => setPrice(e.target.value)} />
                    </div>
                    <div className='col-12 col-sm-12 col-lg-6 '>
                      <label for="exampleInputPassword1" class="form-label">Category</label>
                      <select className='form-control' name="category" id="" value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="Electronics">Electronics</option>
                        <option value="Cameras">Camera</option>
                        <option value="Laptops">Laptop</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Headphones">Headphones</option>
                        <option value="Food">Food</option>
                        <option value="Books">Books</option>
                        <option value="Sports">Sports</option>
                        <option value="Outdoor">Outdoor</option>
                        <option value="Home">Home</option>
                      </select>
                    </div>
                    <div className='col-12 col-sm-12 col-lg-6 '>
                      <label for="exampleInputPassword1" class="form-label">Stock</label>
                      <input type="number" class="form-control" value={stock} onChange={(e) => setStock(e.target.value)} />
                    </div>
                    <div className='col-12 col-sm-12 col-lg-6 '>
                      <label for="exampleInputPassword1" class="form-label">Seller</label>
                      <input type="text" class="form-control" value={seller} onChange={(e) => setSeller(e.target.value)} />
                    </div>
                  </div>
                </div>

                <div>
                  <Link to="/user/dashboard">
                    <i className="fa-solid fa-delete-left fs-1"></i>
                  </Link>
                  <button type="submit" class="btn btn-primary mx-4 mb-3">Update Product</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpdateProduct