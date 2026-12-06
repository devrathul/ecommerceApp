require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/dbConnection");
const authenticationRoutes = require("./routes/authenticationRoutes");
const userProfileRoutes = require("./routes/userProfileRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const contactRoutes = require("./routes/contactRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const allowedOrigins = (
    `${process.env.CLIENT_ORIGIN || "http://localhost:5173"},https://ecommerce-app-gyx1.vercel.app`
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(
    cors({
        origin(origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Origin is not allowed by CORS"));
        },
    }),
);
app.use(express.json({ limit: "1mb" }));
app.use((req, res, next) => {
    req.body = req.body || {};
    next();
});

app.get("/", (req, res) => {
    res.json({ message: "Welcome to the Northstar Trends API" });
});
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

const ensureDatabaseConnection = async (req, res, next) => {
    try {
        await connectDB();
        return next();
    } catch (error) {
        return next(error);
    }
};

app.use("/api", ensureDatabaseConnection);
app.use("/api/auth", authenticationRoutes);
app.use("/api/users", userProfileRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/contact", contactRoutes);
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
    const dns = require("node:dns");
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI must be configured before starting the server");
    }

    await connectDB();
    const port = Number(process.env.PORT) || 5000;
    app.listen(port, () => {
        console.log(`Server listening on port http://localhost:${port}`);
    });
};

if (require.main === module) {
    startServer().catch((error) => {
        console.error("Server startup failed:", error.message);
        process.exitCode = 1;
    });
}

module.exports = app;
