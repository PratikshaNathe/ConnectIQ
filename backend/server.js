import express from "express";
import cors from "cors"
import connectDB from "./src/config/db.js";
import dotenv from "dotenv"

dotenv.config();


const app = express();
//middlewares
app.use(cors());
app.use(express.json());

//test the route
app.get("/",(req,res)=>res.send("ConnectIQ API is running"))

const PORT = process.env.PORT || 8000;

//listen server
connectDB()
app.listen(PORT,
    ()=>console.log(`server is running on http://localhost:${PORT}`))

