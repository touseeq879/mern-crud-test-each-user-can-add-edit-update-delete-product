// check if user is Authenticated
import jwt from "jsonwebtoken"
import ErrorHandler from "../utils/ErrorHandler.js"
import catchAsyncErrors from "./catchAsyncError.js"
import User from "../models/user.js"
export const isAuthenticatedUser = catchAsyncErrors(async (req, res, next) => {
    // console.log("token from cookies:", req.cookies.token);
    const { token } = req.cookies
    if (!token) {
        return next(new ErrorHandler("Login first to access this resource", 401))
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id)
    next()
})