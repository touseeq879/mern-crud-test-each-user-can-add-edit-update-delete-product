import express from "express"
import { deleteProduct, getProductDetail, getProducts, newProduct, updateProduct } from "../controllers/productControllers.js"
import { isAuthenticatedUser } from "../middlewares/auth.js"

const router = express.Router()
router.route("/user/add-product").post(isAuthenticatedUser, newProduct)
router.route("/user/products").get(isAuthenticatedUser, getProducts)

router.route("/user/product/:id")
    .get(isAuthenticatedUser, getProductDetail)
    .put(isAuthenticatedUser, updateProduct)
    .delete(isAuthenticatedUser, deleteProduct)

export default router