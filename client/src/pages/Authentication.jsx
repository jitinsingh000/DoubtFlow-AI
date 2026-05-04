import { useState } from "react";
import { ArrowRight, Check, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { useAuth } from "../context/authContextValue";
import { login, register } from "../services/auth";

const TEST_USER = {
    email: "test@gmail.com",
    password: "123456",
};

const Authentication = () => {
    const [mode, setMode] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [remember, setRemember] = useState(true);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { loginUser } = useAuth();

    const isSignup = mode === "signup";

    const switchMode = (nextMode) => {
        setMode(nextMode);
        setError("");
        setConfirmPassword("");
    };

    const fillTestUser = () => {
        switchMode("login");
        setEmail(TEST_USER.email);
        setPassword(TEST_USER.password);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        if (isSignup && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setError("");
            setLoading(true);

            const payload = { email, password };
            const res = isSignup ? await register(payload) : await login(payload);

            loginUser(res.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                (isSignup ? "Signup failed. Please try again." : "Login failed. Check your credentials.")
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#102130] px-4 py-8 text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(45,212,191,0.62),transparent_42%),linear-gradient(180deg,#142034_0%,#1a4650_48%,#43c5b9_100%)]" />
            <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

            <section className="relative w-full max-w-[420px] rounded-xl bg-slate-900/55 px-8 py-9 shadow-2xl shadow-black/35 ring-1 ring-white/10 backdrop-blur-md">
                <div className="mb-8 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/15 text-cyan-100">
                        <Sparkles size={20} />
                    </div>
                    <div>
                        <h1 className="text-xl font-semibold">DoubtFlow AI</h1>
                        <p className="text-sm text-slate-400">Context-aware learning workspace</p>
                    </div>
                </div>

                <div className="mb-7 grid grid-cols-2 text-sm">
                    <button
                        type="button"
                        onClick={() => switchMode("login")}
                        className={`pb-2 transition ${!isSignup
                            ? "border-b border-cyan-300 text-white"
                            : "border-b border-white/10 text-slate-400 hover:text-slate-200"
                            }`}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className={`pb-2 transition ${isSignup
                            ? "border-b border-cyan-300 text-white"
                            : "border-b border-white/10 text-slate-400 hover:text-slate-200"
                            }`}
                    >
                        Sign Up
                    </button>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <label className="flex h-11 items-center gap-2 border-b border-white/14 text-slate-400 focus-within:border-cyan-300/70">
                        <Mail size={16} />
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                        />
                    </label>

                    <label className="flex h-11 items-center gap-2 border-b border-white/14 text-slate-400 focus-within:border-cyan-300/70">
                        <LockKeyhole size={16} />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                        />
                    </label>

                    {isSignup && (
                        <label className="flex h-11 items-center gap-2 border-b border-white/14 text-slate-400 focus-within:border-cyan-300/70">
                            <LockKeyhole size={16} />
                            <input
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                            />
                        </label>
                    )}

                    {!isSignup && (
                        <button
                            type="button"
                            onClick={() => setRemember((prev) => !prev)}
                            className="flex items-center gap-2 text-xs text-slate-400"
                        >
                            <span className={`flex h-4 w-4 items-center justify-center rounded-sm ${remember ? "bg-cyan-300 text-slate-950" : "bg-white/10"}`}>
                                {remember && <Check size={12} />}
                            </span>
                            Remember me
                        </button>
                    )}

                    {error && (
                        <div className="rounded-lg bg-red-500/12 px-3 py-2 text-sm text-red-100">
                            {error}
                        </div>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-1">
                        <button
                            type="submit"
                            disabled={!email.trim() || !password.trim() || (isSignup && !confirmPassword.trim()) || loading}
                            className="inline-flex h-10 min-w-28 items-center justify-center rounded-full bg-cyan-300 px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-400"
                        >
                            {loading ? "Please wait..." : isSignup ? "Create" : "Login"}
                        </button>

                        {!isSignup && (
                            <button
                                type="button"
                                onClick={fillTestUser}
                                className="inline-flex items-center gap-1 text-xs font-medium text-cyan-100/85 transition hover:text-cyan-100"
                            >
                                Use test login
                                <ArrowRight size={13} />
                            </button>
                        )}
                    </div>
                </form>

                {!isSignup && (
                    <div className="mt-7 rounded-xl bg-white/[0.06] px-4 py-3 text-xs leading-5 text-slate-300">
                        Test account: <span className="text-white">{TEST_USER.email}</span> / <span className="text-white">{TEST_USER.password}</span>
                    </div>
                )}
            </section>
        </main>
    );
};

export default Authentication;
