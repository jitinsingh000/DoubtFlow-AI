import { useState } from "react";
import { SendHorizontal } from "lucide-react";
import { useChat } from "../context/chatContextValue";

const InputBox = () => {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const { sendMessage, activeChat, createChat } = useChat();

    const handleSend = async () => {
        const trimmedText = text.trim();

        if (loading || !trimmedText) return;

        let chatId = activeChat;

        try {
            setLoading(true);

            if (!chatId) {
                const newChat = await createChat(trimmedText);
                if (!newChat?._id) return;
                chatId = newChat._id;
            }

            setText("");
            await sendMessage(trimmedText, chatId);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer className="flex h-[88px] items-center bg-[#1b1d20]/95 px-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="mx-auto flex h-14 w-full max-w-4xl items-center gap-3 rounded-2xl bg-[#272b30] p-2 shadow-2xl shadow-black/20">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    rows={1}
                    disabled={loading}
                    className="h-10 max-h-10 flex-1 resize-none overflow-hidden bg-transparent px-3 py-2 text-[15px] leading-6 text-white outline-none placeholder:text-slate-500 disabled:cursor-not-allowed"
                    placeholder="Ask anything..."
                />

                <button
                    type="button"
                    onClick={handleSend}
                    disabled={!text.trim() || loading}
                    title="Send message"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                >
                    <SendHorizontal size={19} />
                </button>
            </div>
        </footer>
    );
};

export default InputBox;
