import mongoose from "mongoose"
import catchAsyncError from "../middlewares/catchAsyncError.js"
import Product from "../models/product.js"
import ErrorHandler from "../utils/ErrorHandler.js"
import APIFilters from "../utils/apiFilters.js"
import user from "../models/user.js"

export const getProducts = async (req, res, next) => {
    console.log("getProducts and req.query:", req.query)
    const resPerPage = 10
    // apply search + filter
    const apiFilter = new APIFilters(Product.find({ user: req.user._id }), req.query).search().filters()

    // count befor pagination
    let products = await apiFilter.query.clone().populate("user", "name email -_id")
    const filterProductsCount = products.length;

    // apply pagination
    apiFilter.pagination(resPerPage)

    // run paginate query with populate
    products = await apiFilter.query.clone().populate("user", "name email -_id")

    if (!products) {
        return next(new ErrorHandler("Product not found", 401))
    }
    res.status(200).json({ products, resPerPage, filterProductsCount });
}


// create new product
export const newProduct = catchAsyncError(async (req, res) => {
    // console.log("created product is:", req.body)

    req.body.user = req.user._id
    const product = await Product.create(req.body)
    res.status(200).json({
        product
    })
})

export const getProductDetail = async (req, res, next) => {
    // console.log("getproductDetail call...")
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new ErrorHandler("Invalid ID", 400))
    }
    const products = await Product.findOne({ _id: req.params.id, user: req.user._id }).populate("user", "name email -_id");
    if (!products) {
        return next(new ErrorHandler("Product not found", 401))
    }
    res.status(200).json({ products });
}

export const updateProduct = async (req, res, next) => {
    console.log("updateProduct function call...")
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new ErrorHandler("Invalid ID", 400))
    }
    let products = await Product.findById({ _id: req.params.id, user: req.user._id })
    if (!products) {
        return next(new ErrorHandler("Product not found", 401))
    }
    products = await Product.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true })


    res.status(200).json({ products });
}

export const deleteProduct = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new ErrorHandler("Invalid ID", 400))
    }
    let products = await Product.findById({ _id: req.params.id, user: req.user._id })
    if (!products) {
        return next(new ErrorHandler("Product not found", 401))
    }
    products = await Product.findOneAndDelete({ _id: req.params.id, user: req.user._id })

    res.status(200).json({ message: "Products deleted" });
}