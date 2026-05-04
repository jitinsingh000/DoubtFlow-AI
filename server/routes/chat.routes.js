import express from "express";
import {
    createChat,
    getChats,
    getMessages,
    sendMessage,
    deleteChat,
    askAI,
    getAskHistory,
} from "../controllers/chat.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, createChat);
router.get("/", authMiddleware, getChats);
router.get("/messages/:chatId", authMiddleware, getMessages);
router.post("/message", authMiddleware, sendMessage);
router.delete("/:chatId", authMiddleware, deleteChat);
router.post("/ask", authMiddleware, askAI);
router.get("/ask/:chatId", authMiddleware, getAskHistory);

export default router;
