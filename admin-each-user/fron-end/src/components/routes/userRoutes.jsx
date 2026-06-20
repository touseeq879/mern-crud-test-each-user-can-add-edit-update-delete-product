import { createBrowserRouter } from "react-router-dom"
import { lazy, Suspense } from "react"
import Login from "../auth/Login"
import Register from "../auth/Register"
import ProtectedRoute from "../auth/ProtectedRoute"
const Home = lazy(() => import("../../pages/Home"))
const AddProduct = lazy(() => import("../product/AddProduct"))
const ViewProduct = lazy(() => import("../product/ViewProduct"))
const UpdateProduct = lazy(() => import("../product/UpdateProduct"))
const router = createBrowserRouter([
    { path: "/", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "*", element: <p>404 Error - Nothing here</p> },
    {
        element: <ProtectedRoute />,
        children: [
            {
                path: "/user/dashboard", element: (
                    <Suspense fallback={<div></div>}>
                        <Home />
                    </Suspense>
                )
            },
            {
                path: "/user/add-product", element: (
                    <Suspense fallback={<div></div>}>
                        <AddProduct />
                    </Suspense>
                )
            },
            {
                path: "/user/view-product/:id", element: (
                    <Suspense fallback={<div></div>}>
                        <ViewProduct />
                    </Suspense>
                )
            },
            {
                path: "/user/update-product/:id", element: (
                    <Suspense fallback={<div></div>}>
                        <UpdateProduct />
                    </Suspense>
                )
            },
        ]
    },
])
export default router
