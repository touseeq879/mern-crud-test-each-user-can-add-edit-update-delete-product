import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useSelector } from 'react-redux'
import { useLoginMutation } from '../../redux/api/authApi'
import toast from 'react-hot-toast'
import Cookies from 'js-cookie'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()
    const [login, { isLoading, error, isSuccess, data }] = useLoginMutation()
    const { isAuthenticated } = useSelector((state) => state.auth)

    useEffect(() => {
        if (error) {
            toast.error(error.data?.message || "Login failed")
        }
        if (isSuccess && data && isAuthenticated) {
            Cookies.get("token", data.token, { path: "/" });
            toast.success("Login success")
            navigate("user/dashboard")
        }
    }, [error, isSuccess, data, isAuthenticated, navigate])

    const submitHandler = () => {
        
        const loginData = { email, password }
        login(loginData)
    }

    return (
        <>
            <div className='container' >
                <div className='row d-flex vh-100 justify-content-center align-items-center'>
                    <div className='col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6'>
                        <div className='card p-3'>
                            <div className='card-body'>
                                <form>
                                    <div class="mb-3">
                                        <label for="exampleInputEmail1" class="form-label">Email address</label>
                                        <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={email} onChange={(e) => setEmail(e.target.value)} />

                                    </div>
                                    <div class="mb-3">
                                        <label for="exampleInputPassword1" class="form-label">Password</label>
                                        <input type="password" class="form-control" id="exampleInputPassword1" value={password} onChange={(e) => setPassword(e.target.value)} />
                                    </div>
                                </form>
                                <button type="button" onClick={submitHandler} class="btn btn-primary me-4">Login</button>
                                <Link to="/register">
                                    Register
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login