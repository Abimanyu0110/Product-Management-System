import express from "express";
import http from "http";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// ------------ Route files -----------------
import adminRoute from "./Route/adminRoute.js";
import productRoute from "./Route/productRoute.js";

const app = express();

const server = http.createServer(app);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --------- Serve static files ----------------
app.use(express.static(path.join(__dirname, "public")));

// --------- API Routes ------------------------
app.use("/api/admin", adminRoute);
app.use("/api/product", productRoute);

// --------- HTML Pages ---------------------
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/pages/login/login.html"));
});

app.get("/signup", (req, res) => {
    res.sendFile(path.join(__dirname, "public/pages/login/signUp.html"));
});

app.get("/productList", (req, res) => {
    res.sendFile(path.join(__dirname, "public/pages/products/productList.html"));
});

app.get("/addProduct", (req, res) => {
    res.sendFile(path.join(__dirname, "public/pages/products/addProduct.html"));
});

app.get("/editProduct", (req, res) => {
    res.sendFile(path.join(__dirname, "public/pages/products/editProduct.html"));
});

app.get("/viewProduct", (req, res) => {
    res.sendFile(path.join(__dirname, "public/pages/products/viewProduct.html"));
});

app.get("/productReport", (req, res) => {
    res.sendFile(path.join(__dirname, "public/pages/products/productReport.html"));
});

// ---------- Backend Start function ----------------
const start = async () => {
    try {
        server.listen(8080, () => {
            console.log("Server Port 8080");
        });
    } catch (err) {
        console.log(err.message);
    }
};

start();