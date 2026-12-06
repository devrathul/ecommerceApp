const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const connectDB = require("./config/dbConnection");



const app = express();



const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        app.use(express.json());
        app.listen(PORT, () => { console.log(`Server is running on port http://localhost:${PORT}`) })
    } catch (err) {
        console.log(err);
    }
}


startServer();