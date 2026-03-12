import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'; 
import connectDB from './config/database.js'; 
import userRoute from './routes/userRoute.js';  
import cookieParser from 'cookie-parser';
import messageRoute from './routes/messageRoute.js';
import { app, server } from './socket/socket.js'; // Import the socket.io instance
import path from 'path';


dotenv.config({});

const PORT = process.env.PORT || 5000;


const __dirname = path.resolve();


//middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
const corsOptions = {
  origin: 'https://chat-app-2mg0.onrender.com',
  credentials: true,            //access-control-allow-credentials:true
  
}
app.use(cors(corsOptions));


//routes
app.use("/api/v1/user",userRoute); 
app.use("/api/v1/message",messageRoute);

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '/frontend/dist')));
app.get(/.*/, (_, res) => {
  res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
});
 
server.listen(PORT, () => {
  connectDB();    
  console.log(`Server is running on the port ${PORT}`);
});