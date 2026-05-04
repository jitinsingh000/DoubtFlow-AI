import Chat from "../models/chat.model.js";
import Message from "../models/message.model.js";
import { getChatHistoryLimit, streamAI } from "../services/ai.service.js";

export const getAskHistory = async (req, res) => {
    try {
        const { chatId } = req.params;
        const asks = await Message.find({ chatId, type: "ask" }).sort({ createdAt: -1 });

        res.json(asks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch asks" });
    }
};

export const askAI = async (req, res) => {
    try {
        const { chatId, question, context } = req.body;
        const prompt = `
Context:
${context}

Question:
${question}

Answer in max 40-50 words, concise.
`;

        const answer = await streamAI({ message: prompt, mode: "ask" });

        const askEntry = await Message.create({
            chatId,
            type: "ask",
            question,
            answer,
            context,
        });

        res.json({ ask: askEntry });
    } catch (err) {
        console.error("ASK ERROR:", err);
        res.status(500).json({ message: "Ask failed" });
    }
};

const generateChatTitle = (text) => {
    if (!text) return "New Chat";

    const cleaned = text.replace(/\n/g, " ").trim();
    const title = cleaned.split(" ").slice(0, 5).join(" ");

    return title.length > 30 ? title.slice(0, 30) : title;
};

export const createChat = async (req, res) => {
    try {
        const { firstMessage } = req.body;
        const title = firstMessage ? generateChatTitle(firstMessage) : "New Chat";

        const chat = await Chat.create({
            userId: req.userId,
            title,
        });

        res.status(201).json(chat);
    } catch (err) {
        res.status(500).json({
            message: "Chat creation failed",
            error: err.message,
        });
    }
};

export const getChats = async (req, res) => {
    try {
        const chats = await Chat.find({ userId: req.userId }).sort({ updatedAt: -1 });
        res.json(chats);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch chats" });
    }
};

export const getMessages = async (req, res) => {
    try {
        const { chatId } = req.params;
        const messages = await Message.find({ chatId }).sort({ createdAt: 1 });

        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch messages" });
    }
};

export const sendMessage = async (req, res) => {
    try {
        const { chatId, content } = req.body;

        await Message.create({
            chatId,
            role: "user",
            content,
            type: "chat",
        });

        const chat = await Chat.findById(chatId);

        if (!chat) return res.status(404).send("Chat not found");

        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.setHeader("Transfer-Encoding", "chunked");

        const previousMessages = await Message.find({
            chatId,
            type: "chat",
        }).sort({ createdAt: 1 });

        const contents = previousMessages
            .slice(-getChatHistoryLimit())
            .map((msg) => ({
                role: msg.role === "user" ? "user" : "model",
                parts: [{ text: msg.content }],
            }));

        contents.unshift({
            role: "user",
            parts: [{
                text: "You are a coding tutor. Always format answers using proper markdown. Use headings, bullet points, and code blocks.",
            }],
        });

        contents.push({
            role: "user",
            parts: [{ text: content }],
        });

        let aiText = "";

        await streamAI({ contents }, (chunk) => {
            aiText += chunk;
            res.write(chunk);
        });

        res.end();

        await Message.create({
            chatId,
            role: "assistant",
            content: aiText,
            type: "chat",
        });
    } catch (err) {
        console.error(err);
        if (!res.headersSent) {
            res.status(500).send("stream failed");
            return;
        }

        res.end();
    }
};

export const deleteChat = async (req, res) => {
    try {
        const { chatId } = req.params;
        const chat = await Chat.findOne({ _id: chatId, userId: req.userId });

        if (!chat) {
            return res.status(404).json({ message: "Chat not found" });
        }

        await Message.deleteMany({ chatId });
        await Chat.findByIdAndDelete(chatId);

        res.json({ message: "Chat deleted" });
    } catch (err) {
        res.status(500).json({ message: "Delete failed" });
    }
};
