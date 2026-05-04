import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useChat } from "../context/chatContextValue";

const ChatWindow = () => {
    const {
        messages,
        isNewChat,
        setSelectedText,
        setIsAskOpen,
        error,
        loading,
    } = useChat();

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleMouseUp = () => {
        const selection = window.getSelection().toString().trim();

        if (selection) {
            setSelectedText(selection);
            setIsAskOpen(true);
        }
    };

    if (isNewChat) {
        return (
            <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
                <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center text-center">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                        <Sparkles size={22} />
                    </div>
                    <h2 className="text-2xl font-semibold tracking-normal text-white sm:text-3xl">
                        What are we learning today?
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                        Ask a coding question, paste a concept, or select any answer text later to open the doubt panel with context.
                    </p>
                    <div className="mt-8 grid w-full gap-3 text-left sm:grid-cols-3">
                        {["Explain a concept", "Review my code", "Make a study plan"].map((item) => (
                            <div
                                key={item}
                                className="rounded-xl bg-white/[0.04] p-4 text-sm text-slate-300"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main
            onMouseUp={handleMouseUp}
            className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-4xl space-y-5">
                {error && (
                    <div className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-200">
                        {error}
                    </div>
                )}

                {messages.length === 0 && (
                    <div className="flex min-h-[45vh] items-center justify-center text-center">
                        <div className="max-w-sm">
                            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.05] text-slate-300">
                                <Sparkles size={18} />
                            </div>
                            <h2 className="text-lg font-semibold text-white">
                                {loading ? "Loading conversation..." : "This chat is ready"}
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                {loading
                                    ? "Messages will appear here in a moment."
                                    : "Send a message below to continue the conversation."}
                            </p>
                        </div>
                    </div>
                )}

                {messages
                    .filter((msg) => msg && msg.role)
                    .map((msg, i) => {
                        const isUser = msg.role === "user";

                        return (
                            <article
                                key={i}
                                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-[15px] leading-7 shadow-sm sm:max-w-[78%] ${
                                        isUser
                                            ? "rounded-br-md bg-blue-600 text-white"
                                            : "rounded-bl-md bg-[#283241] text-slate-100"
                                    }`}
                                >
                                    {msg.isLoading ? (
                                        <div className="flex h-7 items-center gap-1.5">
                                            <span className="h-2 w-2 animate-pulse rounded-full bg-slate-200" />
                                            <span className="h-2 w-2 animate-pulse rounded-full bg-slate-200 [animation-delay:150ms]" />
                                            <span className="h-2 w-2 animate-pulse rounded-full bg-slate-200 [animation-delay:300ms]" />
                                        </div>
                                    ) : (
                                        <div className="chat-markdown">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    code({ className, children, ...props }) {
                                                        const match = /language-(\w+)/.exec(className || "");

                                                        return match ? (
                                                            <SyntaxHighlighter
                                                                {...props}
                                                                style={vscDarkPlus}
                                                                language={match?.[1] || "javascript"}
                                                                PreTag="div"
                                                                customStyle={{
                                                                    margin: "12px 0 0",
                                                                    borderRadius: "8px",
                                                                    fontSize: "13px",
                                                                }}
                                                            >
                                                                {String(children).replace(/\n$/, "")}
                                                            </SyntaxHighlighter>
                                                        ) : (
                                                            <code className="rounded bg-black/25 px-1.5 py-0.5 text-[0.92em] text-cyan-100">
                                                                {children}
                                                            </code>
                                                        );
                                                    },
                                                }}
                                            >
                                                {msg.content}
                                            </ReactMarkdown>
                                        </div>
                                    )}
                                </div>
                            </article>
                        );
                    })}

                <div ref={bottomRef} />
            </div>
        </main>
    );
};

export default ChatWindow;
