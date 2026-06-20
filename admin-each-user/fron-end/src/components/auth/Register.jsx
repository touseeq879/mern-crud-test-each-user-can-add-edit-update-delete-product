import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useSelector } from 'react-redux'
import { useRegisterMutation } from '../../redux/api/authApi'
import toast from 'react-hot-toast'
const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()
  const [register, { isLoading, error, isSuccess }] = useRegisterMutation()
  const { isAuthenticated } = useSelector((state) => state.auth)

  useEffect(() => {
    if (error) {
      toast.error(error.data.message)
    }
    if (isAuthenticated) {
      toast.success("Register successfull")
      navigate("/")
    }
  }, [error, isSuccess, isAuthenticated])

  const submitHandler = (e) => {
    e.preventDefault()
    const registerData = {
      name, email, password
    }
    register(registerData)
  }
  return (
    <>
      <div className='container'>
        <div className='row d-flex vh-100 justify-content-center align-items-center'>
          <div className='col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'>
            <div className='card p-3'>
              <div className='card-body'>
                <form onSubmit={submitHandler}>
                  <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Name</label>
                    <input type="text" class="form-control" value={name} onChange={(e) => setName(e.target.value)} />

                  </div>
                  <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Email</label>
                    <input type="email" class="form-control" aria-describedby="emailHelp" value={email} onChange={(e) => setEmail(e.target.value)} />

                  </div>
                  <div class="mb-3">
                    <label for="exampleInputPassword1" class="form-label">Password</label>
                    <input type="password" class="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  <button type="submit" class="btn btn-primary me-4">Register</button>
                  <Link to="/">
                    Login
                  </Link>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register