import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
// Import routes
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import adRoutes from "./routes/adRoutes.js";
import { sequelize, ensureDatabase } from "./config/database.js";
import "./Models/index.js";


// Config
dotenv.config();
const app = express();
const server = http.createServer(app);

// Socket.io for real-time chat
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // your Vite front-end
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("✅ Socket connected", socket.id);

  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined their room`);
  });

  socket.on("sendMessage", (msg) => {
    console.log("📤 Sending message to:", msg.receiverId);
    io.to(msg.receiverId).emit("receiveMessage", msg);
  });
  socket.on("disconnect", () => {
    console.log("❌ User disconnected");
  });
});

export { io };



// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/reviews", reviewRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/ads", adRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("✅ TijaraNet API is running");
});


const connectDB = async () => {
  try {
    await ensureDatabase();
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("✅ MySQL connected and models synchronized");
    const PORT = process.env.PORT || 3000;
    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ MySQL connection error:", error.message || error.code || error);
    process.exitCode = 1;
  }
};

connectDB();
