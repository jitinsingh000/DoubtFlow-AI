import { useCallback, useEffect, useRef, useState } from "react";
import { Brain, ChevronDown, Loader2, X } from "lucide-react";
import { useChat } from "../context/chatContextValue";
import API from "../services/api";

const AskPanel = () => {
    const { selectedText, setSelectedText, isAskOpen, setIsAskOpen, activeChat } = useChat();
    const [question, setQuestion] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);
    const [asks, setAsks] = useState([]);
    const [openIndex, setOpenIndex] = useState(null);
    const activeChatRef = useRef(activeChat);

    const fetchAsks = useCallback(async (chatId = activeChatRef.current) => {
        if (!chatId) {
            setAsks([]);
            return;
        }

        try {
            const res = await API.get(`/chat/ask/${chatId}`);
            if (activeChatRef.current === chatId) {
                setAsks(res.data);
            }
        } catch (err) {
            console.log(err);
        }
    }, []);

    const handleAsk = async () => {
        const trimmedQuestion = question.trim();

        if (!trimmedQuestion || !activeChat || loading) return;

        try {
            setLoading(true);
            setResponse("");

            const res = await API.post("/chat/ask", {
                chatId: activeChat,
                question: trimmedQuestion,
                context: selectedText,
            });

            setResponse(res.data.ask.answer);
            setQuestion("");
            await fetchAsks(activeChat);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        activeChatRef.current = activeChat;
        setResponse("");
        setQuestion("");
        setOpenIndex(null);
        setSelectedText("");
        setAsks([]);

        if (activeChat) {
            fetchAsks(activeChat);
        }
    }, [activeChat, fetchAsks, setSelectedText]);

    const panel = (
        <aside className="flex h-full flex-col bg-[#171a1f] text-white">
            <div className="flex h-16 items-center justify-between px-5 shadow-[0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-200">
                        <Brain size={18} />
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold">Doubt Panel</h2>
                        <p className="text-xs text-slate-500">Ask with selected context</p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setIsAskOpen(false)}
                    title="Close panel"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/[0.06] hover:text-white md:hidden"
                >
                    <X size={18} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
                <div className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                    Context
                </div>
                <div className="max-h-36 overflow-y-auto rounded-xl bg-[#222a35] p-3 text-sm leading-6 text-slate-200">
                    {selectedText || (
                        <span className="text-slate-500">
                            Select text from a chat response to attach context.
                        </span>
                    )}
                </div>

                <form
                    className="mt-4 space-y-3"
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleAsk();
                    }}
                >
                    <input
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                handleAsk();
                            }
                        }}
                        disabled={loading}
                        placeholder="Ask your doubt..."
                        className="h-11 w-full rounded-lg bg-white/[0.05] px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:bg-white/[0.07] disabled:cursor-not-allowed"
                    />

                    <button
                        type="submit"
                        disabled={loading || !question.trim() || !activeChat}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                    >
                        {loading && <Loader2 size={17} className="animate-spin" />}
                        {loading ? "Thinking..." : "Ask"}
                    </button>
                </form>

                {response && (
                    <div className="mt-5 rounded-xl bg-cyan-300/5 p-3 text-sm leading-6 text-slate-100">
                        {response}
                    </div>
                )}

                <div className="mt-6">
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-sm font-semibold">Previous Doubts</h3>
                        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-xs text-slate-400">
                            {asks.length}
                        </span>
                    </div>

                    {asks.length === 0 ? (
                        <div className="rounded-xl bg-white/[0.03] px-3 py-6 text-center text-sm text-slate-500">
                            No doubts yet for this chat.
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {asks.map((ask, i) => (
                                <div key={ask._id || i} className="overflow-hidden rounded-xl bg-white/[0.04]">
                                    <button
                                        type="button"
                                        onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                        className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm text-slate-100 transition hover:bg-white/[0.04]"
                                    >
                                        <span className="truncate">{ask.question}</span>
                                        <ChevronDown
                                            size={16}
                                            className={`shrink-0 text-slate-500 transition ${openIndex === i ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {openIndex === i && (
                                        <div className="space-y-3 px-3 pb-3 pt-1 text-sm leading-6 text-slate-300">
                                            <p>
                                                <span className="font-medium text-slate-100">Context:</span>{" "}
                                                {ask.context || "No context selected"}
                                            </p>
                                            <p>
                                                <span className="font-medium text-slate-100">Answer:</span>{" "}
                                                {ask.answer}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );

    return (
        <>
            <div className="hidden fixed inset-y-0 right-0 w-[360px] shadow-[-1px_0_0_rgba(255,255,255,0.04)] md:block">
                {panel}
            </div>

            {isAskOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 md:hidden">
                    <div className="ml-auto h-full w-[90vw] max-w-[380px] shadow-2xl shadow-black/40">
                        {panel}
                    </div>
                </div>
            )}
        </>
    );
};

export default AskPanel;
