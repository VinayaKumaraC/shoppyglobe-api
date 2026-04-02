/**
 * Main Entry Point
 */

const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorMiddleware");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));

// Error Handler
app.use(errorHandler);

// PORT 9090
const PORT = process.env.PORT || 9090;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});