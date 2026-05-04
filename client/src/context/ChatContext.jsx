import { useCallback, useState } from "react";
import { apiUrl } from "../config/api";
import API from "../services/api";
import { ChatContext } from "./chatContextValue";

export const ChatProvider = ({ children }) => {
    const [chats, setChats] = useState([]);
    const [messages, setMessages] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [isNewChat, setIsNewChat] = useState(true);
    const [selectedText, setSelectedText] = useState("");
    const [isAskOpen, setIsAskOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchChats = useCallback(async () => {
        try {
            setLoading(true);
            const res = await API.get("/chat");
            setChats(Array.isArray(res.data) ? res.data : []);
            setActiveChat(null);
            setMessages([]);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createChat = async (firstMessage) => {
        try {
            const res = await API.post("/chat/create", {
                firstMessage,
            });

            setChats((prev) => [res.data, ...(Array.isArray(prev) ? prev : [])]);
            setActiveChat(res.data._id);
            setMessages([]);
            setIsNewChat(false);

            return res.data;
        } catch (err) {
            console.log(err);
            return null;
        }
    };

    const fetchMessages = async (chatId) => {
        try {
            setError("");
            setLoading(true);
            setActiveChat(chatId);
            setIsNewChat(false);
            setMessages([]);

            const res = await API.get(`/chat/messages/${chatId}`);

            const chatMessages = Array.isArray(res.data) ? res.data : [];
            setMessages(chatMessages.filter((m) => m.type === "chat"));
        } catch (err) {
            console.log(err);
            setError("Unable to load this chat");
        } finally {
            setLoading(false);
        }
    };

    const sendMessage = async (text, chatIdParam) => {
        setLoading(true);
        const chatId = chatIdParam || activeChat;

        if (!chatId) {
            setLoading(false);
            return;
        }

        try {
            setError("");
            setMessages((prev) => [
                ...prev,
                { role: "user", content: text, type: "chat" },
                { role: "assistant", content: "", type: "chat", isLoading: true },
            ]);

            const res = await fetch(apiUrl("/chat/message"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({ chatId, content: text }),
            });

            if (!res.ok || !res.body) {
                throw new Error("Message request failed");
            }

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let aiText = "";

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                aiText += decoder.decode(value);

                setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = {
                        role: "assistant",
                        content: aiText,
                        type: "chat",
                        isLoading: false,
                    };
                    return updated;
                });
            }
        } catch (err) {
            console.log(err);
            setError("AI failed");
            setMessages((prev) => {
                const updated = [...prev];
                const lastMessage = updated[updated.length - 1];

                if (lastMessage?.isLoading) {
                    updated[updated.length - 1] = {
                        role: "assistant",
                        content: "Sorry, I could not generate a response. Please try again.",
                        type: "chat",
                        isLoading: false,
                    };
                }

                return updated;
            });
        } finally {
            setLoading(false);
        }
    };

    const deleteChat = async (chatId) => {
        try {
            await API.delete(`/chat/${chatId}`);
            setChats((prev) => (Array.isArray(prev) ? prev.filter((c) => c._id !== chatId) : []));

            if (activeChat === chatId) {
                setActiveChat(null);
                setMessages([]);
                setIsNewChat(true);
            }
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <ChatContext.Provider
            value={{
                chats,
                messages,
                activeChat,
                setActiveChat,
                setMessages,
                fetchChats,
                createChat,
                fetchMessages,
                sendMessage,
                deleteChat,
                isNewChat,
                setIsNewChat,
                selectedText,
                setSelectedText,
                isAskOpen,
                setIsAskOpen,
                isSidebarOpen,
                setIsSidebarOpen,
                loading,
                error,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};
