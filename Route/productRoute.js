import express from "express";
import productController from "../Controller/productController.js"

const productRoute = express.Router()

productRoute.post("/manageProducts", productController.manageProducts); // Add and Edit Product Route
productRoute.get("/getProductList", productController.getProductList); // Get Products List Route
productRoute.get("/getProductDataById", productController.getProductDataById); // Get Single product Record route
productRoute.delete("/deleteProductById", productController.deleteProductById); // Delete single product by ID route
productRoute.get("/getProductReport", productController.getProductReport); // Get Product Report route

export default productRoute