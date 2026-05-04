import { useEffect, useState } from "react";
import { LogOut, Plus, Search, Trash2 } from "lucide-react";
import { useAuth } from "../context/authContextValue";
import { useChat } from "../context/chatContextValue";

const Sidebar = () => {
    const {
        chats,
        fetchChats,
        fetchMessages,
        deleteChat,
        activeChat,
        setActiveChat,
        setMessages,
        setIsNewChat,
        isSidebarOpen,
        setIsSidebarOpen,
    } = useChat();

    const { user, logoutUser } = useAuth();
    const [hoveredChat, setHoveredChat] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        if (user) fetchChats();
    }, [fetchChats, user]);

    const handleNewChat = () => {
        setActiveChat(null);
        setMessages([]);
        setIsNewChat(true);
        setIsSidebarOpen(false);
    };

    const handleDelete = (e, chatId) => {
        e.stopPropagation();
        deleteChat(chatId);
    };

    const chatList = Array.isArray(chats) ? chats : [];
    const filteredChats = chatList.filter((chat) =>
        (chat?.title || "").toLowerCase().includes(search.toLowerCase())
    );

    const sidebarContent = (
        <>
            <div className="flex h-16 items-center gap-2 px-4">
                <label className="flex h-10 min-w-0 flex-[1_1_75%] items-center gap-2 rounded-lg bg-white/[0.05] px-3 text-slate-400 focus-within:bg-white/[0.07]">
                    <Search size={16} />
                    <input
                        type="text"
                        placeholder="Search chats..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                    />
                </label>

                <button
                    type="button"
                    onClick={handleNewChat}
                    title="New chat"
                    className="flex h-10 flex-[0_0_20%] items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-500"
                >
                    <Plus size={19} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
                <div className="mb-2 px-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                    Conversations
                </div>

                {filteredChats.length === 0 && (
                    <div className="rounded-xl bg-white/[0.03] px-3 py-6 text-center text-sm text-slate-500">
                        No chats found
                    </div>
                )}

                <div className="space-y-1">
                    {filteredChats.map((chat) => (
                        <button
                            type="button"
                            key={chat._id}
                            onMouseEnter={() => setHoveredChat(chat._id)}
                            onMouseLeave={() => setHoveredChat(null)}
                            onClick={() => {
                                fetchMessages(chat._id);
                                setIsSidebarOpen(false);
                            }}
                            className={`group flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                                activeChat === chat._id
                                    ? "bg-white/10 text-white"
                                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                            }`}
                        >
                            <span className="truncate">{chat.title || "Untitled chat"}</span>

                            <span
                                role="button"
                                tabIndex={0}
                                title="Delete chat"
                                onClick={(e) => handleDelete(e, chat._id)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        handleDelete(e, chat._id);
                                    }
                                }}
                                className={`rounded-md p-1 text-red-300 transition hover:bg-red-500/15 hover:text-red-200 ${
                                    hoveredChat === chat._id ? "opacity-100" : "opacity-0 group-focus-within:opacity-100"
                                }`}
                            >
                                <Trash2 size={15} />
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex h-[88px] items-center px-4">
                <button
                    type="button"
                    onClick={logoutUser}
                    className="flex h-10 w-full items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                    <LogOut size={17} />
                    Logout
                </button>
            </div>
        </>
    );

    return (
        <>
            <aside className="hidden w-[280px] shrink-0 flex-col bg-[#14171b] text-white shadow-[1px_0_0_rgba(255,255,255,0.04)] md:flex">
                {sidebarContent}
            </aside>

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[88vw] max-w-[320px] transform flex-col bg-[#14171b] text-white shadow-2xl shadow-black/40 transition-transform duration-300 md:hidden ${
                    isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {sidebarContent}
            </aside>

            {isSidebarOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 md:hidden"
                />
            )}
        </>
    );
};

export default Sidebar;
