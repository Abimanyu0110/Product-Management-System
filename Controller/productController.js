import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";

// -------- Database Connection file ------------
import connectDB from "../Config/db.js";

const productController = {};

// --------- Add and Edit Products - API -------------------------
productController.manageProducts = asyncHandler(async (req, res) => {
    let responseCode = 200,
        responseMessage = "Product Added Successfully",
        responseData = [];
    try {
        const { id, userId, itemCode, itemName, mrp, buyingPrice, sellingPrice, quantity, status } = req.body; // input params
        let result = [] // for query
        // If id came means it is already created record, so it is for UPDATE
        if (id && id.length > 0) {
            [result] = await connectDB.query(
                `UPDATE products
                    SET itemCode = ?,
                        itemName = ?,
                        mrp = ?,
                        buyingPrice = ?,
                        sellingPrice = ?,
                        updatedBy = ?,
                        quantity = ?,
                        status = ?
                    WHERE id = ?`,
                [itemCode, itemName, mrp, buyingPrice, sellingPrice, userId, quantity, status, id]
            );
            responseMessage = "Product Edited Successfully";
        }
        // If no id means it is new data, so it is for INSERT
        else {
            [result] = await connectDB.query(
                `INSERT INTO products (itemCode, itemName, mrp, buyingPrice, sellingPrice, quantity, createdBy) 
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [itemCode, itemName, mrp, buyingPrice, sellingPrice, quantity, userId]
            );
        }


    } catch (err) {
        console.error(err);
        if (err.code === 'ER_DUP_ENTRY') { // For Duplicate Entry check - Item Code and Item name are unique columns
            responseCode = 409;
            responseMessage = "Item Code or Item Name already exists";
        } else {
            responseCode = 400;
            responseMessage = "Failed";
        }
    }
    return res.json({
        code: responseCode,
        message: responseMessage,
        data: responseData,
    });
});

// --------- Get Products List - API -------------------------
productController.getProductList = asyncHandler(async (req, res) => {
    let responseCode = 200,
        responseMessage = "Success",
        responseData = {};
    try {
        const [result] = await connectDB.query(`SELECT * FROM products`); // All product records
        const [countResult] = await connectDB.query(`SELECT COUNT(*) AS total FROM products`); // Total products

        if (result.length === 0) {
            responseCode = 400;
            responseMessage = "No Products Found!";
            responseData.data = [];
            responseData.count = 0;
        } else {
            responseData.data = result;
            responseData.count = countResult[0].total;
        }

    } catch (err) {
        console.error(err);
        responseCode = 400;
        responseMessage = "Something Went Wrong";
        responseData = {};
    }
    return res.json({
        code: responseCode,
        message: responseMessage,
        data: responseData,
    });
});

// ------------ Get Single product Data By Id - API ---------------------
productController.getProductDataById = asyncHandler(async (req, res) => {
    let responseCode = 200,
        responseMessage = "Success",
        responseData = [];
    try {
        const { id } = req.query; // input params

        // If no id came means code stops at here itself
        if (!id) {
            return res.json({
                code: 400,
                message: "Product ID is required",
                data: {}
            });
        }

        // SQL Query
        const [result] = await connectDB.query(
            `SELECT
                P.id,
                P.itemCode,
                P.itemName,
                P.mrp,
                P.buyingPrice,
                P.sellingPrice,
                P.quantity,
                P.status,

                P.createdAt,
                P.updatedAt,

                CONCAT(A.firstName, ' ', A.lastName) AS createdBy,
                CONCAT(M.firstName, ' ', M.lastName) AS updatedBy

            FROM products P
            LEFT JOIN admins A ON P.createdBy = A.id
            LEFT JOIN admins M ON P.updatedBy = M.id
            WHERE P.id = ?`,
            [id]
        );

        if (result.length === 0) {
            responseCode = 400;
            responseMessage = "No Record Found";
            responseData = [];
        } else {
            responseData = result[0];
        }

    } catch (err) {
        console.error(err);
        responseCode = 409;
        responseMessage = "Something Went Wrong";
    }

    return res.json({
        code: responseCode,
        message: responseMessage,
        data: responseData,
    });
});

// ------------ Get product Report Data - API ---------------------
productController.getProductReport = asyncHandler(async (req, res) => {
    let responseCode = 200,
        responseMessage = "Success",
        responseData = [];
    try {

        // SQL Query
        const [result] = await connectDB.query(
            `SELECT
                COUNT(*) AS totalProducts,
                SUM(CASE WHEN status = 1 THEN 1 ELSE 0 END) AS activeProducts,
                SUM(CASE WHEN status = 0 THEN 1 ELSE 0 END) AS inactiveProducts,
                SUM(quantity) AS totalStockQuantity,
                SUM(buyingPrice * quantity) AS totalInventoryValue
            FROM products`
        );

        if (result.length === 0) {
            responseCode = 400;
            responseMessage = "No Record Found";
            responseData = [];
        } else {
            responseData = result[0];
        }

    } catch (err) {
        console.error(err);
        responseCode = 409;
        responseMessage = "Something Went Wrong";
    }

    return res.json({
        code: responseCode,
        message: responseMessage,
        data: responseData,
    });
});

// -------------- Delete Single Product Data By Id - API -------------------
productController.deleteProductById = asyncHandler(async (req, res) => {
    let responseCode = 200,
        responseMessage = "Deleted Successfully",
        responseData = [];
    try {
        const { id } = req.query; // input params

        // If no id came means code stops at here itself
        if (!id) {
            return res.json({
                code: 400,
                message: "Product ID is required",
                data: {}
            });
        }

        // SQL query
        const [result] = await connectDB.query(
            `DELETE FROM products WHERE id = ?`,
            [id]
        );

        if (result.affectedRows === 0) {
            responseCode = 404;
            responseMessage = "Product not found";
            responseData = [];
        }

    } catch (err) {
        console.error(err);
        responseCode = 409;
        responseMessage = "Something Went Wrong";
    }
    return res.json({
        code: responseCode,
        message: responseMessage,
        data: responseData,
    });
});

//------------
export default productController;
