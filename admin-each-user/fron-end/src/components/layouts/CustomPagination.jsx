import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ReactPaginate from 'react-paginate';
const CustomPagination = ({ resPerPage, filterProductsCount }) => {
    console.log("filterProductsCount in compo:", filterProductsCount)
    const [currentPage, setCurrentPage] = useState(1)
    let [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const page = Number(searchParams.get("page")) || 1
    useEffect(() => {
        setCurrentPage(page)
    }, [page])
    const setCurrentPageNo = (pageNumber) => {
        setCurrentPage(pageNumber)
        if (searchParams.has("page")) {
            searchParams.set("page", pageNumber)
        } else {
            searchParams.append("page", pageNumber)
        }
        const path = window.location.pathname + "?" + searchParams.toString()
        navigate(path)
    }
    const pageCount = Math.ceil(filterProductsCount / resPerPage)
    // console.log("resPerPage:", resPerPage, "filterredProductsCount:", filterProductsCount, "pageCount:", pageCount, "currentPage:", currentPage,)
    return (
        <div className='d-flex justify-content-center my-5'>
            <ReactPaginate
                breakLabel="..."
                nextLabel="next >"
                previousLabel="< prev"
                onPageChange={({ selected }) => setCurrentPageNo(selected + 1)}
                pageRangeDisplayed={10}
                pageCount={pageCount}
                forcePage={currentPage - 1}
                containerClassName="pagination"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                nextClassName="page-item"
                nextLinkClassName="page-link"
                breakClassName="page-item"
                breakLinkClassName="page-link"
                activeClassName="active"
            />
        </div>
    )
}

export default CustomPagination