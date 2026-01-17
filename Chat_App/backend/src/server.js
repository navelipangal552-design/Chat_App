//build a basic API

//const express = require('express'); // we require it from express package

import express from "express";
//import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import messageRoutes from "./routes/message.js";

import path from "path";

import cors from "cors";

//dotenv.config(); // load .env variables
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { ENV } from "./lib/env.js";

import { app,server } from "./lib/socket.js";

// const app = express(); //get an app instance form express
const _dirname = path.resolve();

const PORT = ENV.PORT;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());  // req.body //middleware to comm betn client and server
app.use(cookieParser());

mongoose.connect(ENV.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));
  
  
// app.get("/api/auth/signup",(req,res) => {
//     res.send("Signup point");
// })

app.use("/api/auth",authRoutes);
app.use("/api/messages", messageRoutes);

if(ENV.NODE_ENV === "production"){
    app.use(express.static(path.join(_dirname,"../frontend/dist")))

    app.get("*",(req,res) => {
        res.sendFile(path.join(_dirname,"../frontend","dist","index.html"));
    })
}
// app.listen(PORT, () =>
//   console.log(`Server running on port ${PORT}`)
// );
server.listen(PORT, () => console.log("Server running on port", PORT));
