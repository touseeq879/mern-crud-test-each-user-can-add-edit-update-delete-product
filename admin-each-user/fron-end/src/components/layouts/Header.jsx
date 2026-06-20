import React from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useLazyLogoutQuery } from '../../redux/api/authApi'
import { useSelector } from 'react-redux'

const Header = () => {
    const navigate = useNavigate()
    const { isAuthenticated, user, loading } = useSelector((state) => state.auth)
    const [logout] = useLazyLogoutQuery()
    const logoutHandler = () => {
        logout()
        navigate("/")
    }
    return (
        <>
            <div className='row container mx-auto'>
                <div className='col-12 my-3 p-0'>
                    <nav className="navbar navbar-expand-lg navbar-light bg-light">
                        <div className="container-fluid">
                            <a className="navbar-brand" href="#">Name</a>

                            <div className=" d-flex justify-content-end" >
                                <Link className='me-3' to="/user/add-product">
                                    <i className="fa-solid fa-plus-minus fs-4 mt-2 text-success"></i>
                                </Link>
                                <button className='bg-transparent border-0' onClick={logoutHandler}>
                                    <i className="fa-solid fa-right-from-bracket text-danger fs-4 mt-2"></i>
                                </button>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </>
    )
}

export default Header