require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const authMiddleware = require("./middlewares/auth");
const productRoutes = require("./routes/productRoutes");

const app = express();
connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use("/auth", require("./routes/auth"));

// Authenticated Routes
app.use(authMiddleware); // Protecting Below Routes
app.use("/products", productRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
