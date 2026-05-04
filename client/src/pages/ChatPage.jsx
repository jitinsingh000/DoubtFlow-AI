import { Menu, PanelRightOpen } from "lucide-react";
import AskPanel from "../components/AskPanel";
import ChatWindow from "../components/ChatWindow";
import InputBox from "../components/InputBox";
import Sidebar from "../components/Sidebar";
import { useChat } from "../context/chatContextValue";

const ChatPage = () => {
    const { setIsAskOpen, setIsSidebarOpen } = useChat();

    return (
        <div className="flex h-screen w-screen overflow-hidden bg-[#101215] text-white">
            <Sidebar />

            <section className="flex min-w-0 flex-1 flex-col bg-[#1d2025] md:mr-[360px]">
                <header className="flex h-16 shrink-0 items-center justify-between bg-[#1b1d20]/95 px-4 backdrop-blur sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setIsSidebarOpen(true)}
                            title="Open sidebar"
                            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/[0.06] hover:text-white md:hidden"
                        >
                            <Menu size={20} />
                        </button>

                        <div className="min-w-0">
                            <h1 className="truncate text-base font-semibold text-white sm:text-lg">
                                DoubtFlow AI
                            </h1>
                            <p className="hidden text-xs text-slate-500 sm:block">
                                Contextual learning assistant
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsAskOpen(true)}
                        title="Open doubt panel"
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/[0.06] hover:text-white md:hidden"
                    >
                        <PanelRightOpen size={20} />
                    </button>
                </header>

                <ChatWindow />
                <InputBox />
            </section>

            <AskPanel />
        </div>
    );
};

export default ChatPage;
