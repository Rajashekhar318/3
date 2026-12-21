import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./db.js";
import sRoutes from "./routes/sRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Server Running Successfully");
});

app.use("/api", sRoutes);

connectDB();

app.listen(5000, () => {
    console.log("Server running on port 5000");
});