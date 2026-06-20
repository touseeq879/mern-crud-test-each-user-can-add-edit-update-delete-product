import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useDeleteProductMutation, useGetProductsQuery } from '../redux/api/productsApi'
import { Link, useSearchParams, Navigate, useNavigate } from 'react-router-dom'
import Header from '../components/layouts/Header'
import { toast } from "react-hot-toast";
import CustomPagination from '../components/layouts/CustomPagination'
import Cookies from 'js-cookie'

const Home = () => {
  const token = Cookies.get('token'); // read token from cookie
  const navigate = useNavigate()

  // 👇 Redirect if no token – this runs before any hooks
  if (!token) {
    navigate("/")
  }

  let [searchParams] = useSearchParams()
  const page = searchParams.get("page") || 1;
  const keyword = searchParams.get("keyword") || ""
  const min = searchParams.get("min")
  const max = searchParams.get("max")
  const category = searchParams.get("category")
  const ratings = searchParams.get("ratings")
  const params = { page, keyword }
  min !== null && (params.min = min)
  max !== null && (params.max = max)
  category !== null && (params.category = category)
  ratings !== null && (params.ratings = ratings)


  const { data, isLoading, error } = useGetProductsQuery(params)
  // console.log("data:", data)
  const [deleteProduct, { isLoading: isDeleteLoading, error: productError, isSuccess }] = useDeleteProductMutation()
  const deleteProductHandler = (id) => {
    // console.log("id:", id)
    deleteProduct(id)
  }
  useEffect(() => {
    if (error) {
      toast.error(error.data.message)
    }
    if (productError) {
      toast.error(productError.data.message)
    }
    if (isSuccess) {
      toast.success("Product deleted")
    }
  }, [error, productError, isSuccess])
  if (isLoading) return <h1>Loading..</h1>
  return (
    <>
      <Header />
      <div className='row container mx-auto'>
        <div className='card col-12'>
          <div className='card-body overflow-x-auto'>
            <table className="table ">
              <thead>
                <tr>
                  <th scope="col">Use Name</th>
                  <th scope="col">Prodct Name</th>
                  <th scope="col">Description</th>
                  <th scope="col">Price</th>
                  <th scope="col">Category</th>
                  <th scope="col">Stock</th>
                  <th scope="col">Seller</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {data?.products?.map((pro) => {
                  return (
                    <>
                      <tr>
                        <td>{pro.user.name}</td>
                        <td>{`${pro.name.substring(0, 25)}...`}</td>
                        <td>{`${pro.description.substring(0, 25)}...`}</td>
                        <td>{pro.price}</td>
                        <td>{pro.category}</td>
                        <td>{pro.stock}</td>
                        <td>{pro.seller}</td>
                        <td>
                          <Link to={`/user/view-product/${pro._id}`}>
                            <i className="fa-solid fa-eye"></i>
                          </Link>
                          <Link to={`/user/update-product/${pro._id}`}>
                            <i className="fa-solid fa-file-pen text-success ms-2"></i>
                          </Link>
                          <button className='bg-transparent border-0' onClick={() => deleteProductHandler(pro._id)}>
                            <i className="fa-solid fa-trash text-danger"></i>
                          </button>
                        </td>
                      </tr>
                    </>
                  )
                })}

              </tbody>
            </table>
            <div className=''>
              {data?.products?.length >= 1 && (
                <CustomPagination
                  resPerPage={data.resPerPage}
                  filterProductsCount={data.filterProductsCount}
                />
              )}
            </div>
          </div>
        </div>
      </div >

    </>
  )
}

export default Home
