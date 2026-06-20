import catchAsyncError from "../middlewares/catchAsyncError.js";
import User from "../models/user.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import crypto from "crypto"
import sendToken from "../utils/sendToken.js";

export const registerUser = catchAsyncError(async (req, res, next) => {
    console.log("register  use req.body:", req.body)
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password })
    sendToken(user, 201, res)
})

export const loginUser = catchAsyncError(async (req, res, next) => {
    console.log("login user req.body:", req.body)
    const { email, password } = req.body;
    if (!email || !password) {
        return next(new ErrorHandler("Please enter email & password", 404))
    }
    // find user in database
    const user = await User.findOne({ email }).select("password") 
    if (!user) {
        return next(new ErrorHandler("Please enter email & password", 401))
    }
    // check if password is inCorrect
    const isPasswordMatched = await user.comparePassword(password)
    if (!isPasswordMatched) {
        return next(new ErrorHandler("Invalid email or password", 404))
    }
    sendToken(user, 201, res)
})

export const logout = catchAsyncError(async (req, res, next) => {
    res.cookie("token", null, {
        expires: new Date(Date.now()), 
        httpOnly: true
    })
    res.status(200).json({
        message: "loged out"
    })
})
export const getUserProfile = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req.user._id)
    if (!user) {
        return next(new ErrorHandler("Please login First to access details", 400))
    }
    res.status(200).json({ user })
})