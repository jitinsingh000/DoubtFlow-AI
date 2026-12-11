import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import chatRoutes from "./routes/chat.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;
const normalizeOrigin = (origin) => {
    try {
        return new URL(origin).origin;
    } catch {
        return origin.trim().replace(/\/+$/, "");
    }
};

const allowedOrigins = new Set([
    "https://doubtflowai.onrender.com",
    ...(process.env.CLIENT_ORIGIN || "").split(","),
]
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map(normalizeOrigin));

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.has(normalizeOrigin(origin))) {
            callback(null, true);
            return;
        }

        callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
}));
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

app.get("/", (req, res) => {
    res.send("DoubtFlow AI Backend Running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
