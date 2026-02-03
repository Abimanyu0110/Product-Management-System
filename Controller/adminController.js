import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";

// -------- Database Connection file ------------
import connectDB from "../Config/db.js";

const adminController = {};

// ------------ Admin SignUp - API ---------------------
adminController.manageSignup = asyncHandler(async (req, res) => {
    let responseCode = 200,
        responseMessage = "Successfully Signed Up!",
        responseData = [];
    try {
        const { firstName, lastName, email, password } = req.body; // input params

        const hashedPassword = await bcrypt.hash(password, 10); // password encrypt for security reasons

        // SQL Query
        const [result] = await connectDB.query(
            `INSERT INTO admins (firstName, lastName, email, password) VALUES (?, ?, ?, ?)`,
            [firstName, lastName, email, hashedPassword]
        );

    } catch (err) {
        console.error(err);
        if (err.code === 'ER_DUP_ENTRY') { // Duplicate Entry Check, Because Email column is Unique
            responseCode = 409;
            responseMessage = "Email already exists";
        } else {
            responseCode = 400;
            responseMessage = "Failed to Sign Up";
        }
    }
    return res.json({
        code: responseCode,
        message: responseMessage,
        data: responseData,
    });
});

// ------------ Login - API -----------------------
adminController.login = asyncHandler(async (req, res) => {
    let responseCode = 200,
        responseMessage = "Logged In Successfully!",
        responseData = [];
    try {
        const { email, password } = req.body; // input params

        // SQL Query
        const [result] = await connectDB.query(
            `SELECT * FROM admins 
            WHERE email = ?`,
            [email]
        );

        if (result.length === 0) {
            responseCode = 400;
            responseMessage = "Incorrect Email!";
        } else {

            const admin = result[0]; 

            const isMatch = await bcrypt.compare(password, admin?.password); // password comparision

            if (!isMatch) {
                responseCode = 400;
                responseMessage = "Incorrect Password!";
            } else {
                responseData = {
                    userId: admin.id,
                    userName: admin.firstName + " " + admin.lastName
                };
            }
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

//----------
export default adminController;
