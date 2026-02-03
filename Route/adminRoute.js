import express from "express";
import adminController from "../Controller/adminController.js"

const adminRoute = express.Router()

adminRoute.post("/login", adminController.login); // Login Route
adminRoute.post("/signup", adminController.manageSignup); // Signup Route

export default adminRoute