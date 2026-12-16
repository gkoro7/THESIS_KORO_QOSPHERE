// components/auth/LoginForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/api";

function LoginForm({ onSwitchToRegister }) {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            const data = await loginUser(form);
            sessionStorage.setItem("token", data.token);
            sessionStorage.removeItem("guest");
            sessionStorage.removeItem("guestSearchCount");
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            setError("Login failed. Check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-[420px] items-center justify-between gap-10 rounded-[28px] bg-gradient-to-b from-white to-[#c7cbef] px-10 py-10">
            <div className="flex-1">
                <div className="relative inline-block">
                    <span className="absolute left-15 bottom-0 h-7 w-105 bg-[#2f2f57]" />
                    <span className="relative text-9xl left-20 font-black tracking-tighter italic uppercase text-[#8f7ff8]">
                        LOG IN
                    </span>
                </div>

                <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
                    <span>Don&apos;t have an account?</span>
                    <button
                        type="button"
                        onClick={onSwitchToRegister}
                        className="rounded-lg bg-[#8f7ff8] px-4 py-2 font-medium text-white"
                    >
                        Register now
                    </button>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-[300px] rounded-2xl bg-white p-6 shadow-lg"
            >
                <label className="mb-2 block text-sm font-medium">Email</label>
                <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Type your Email..."
                    className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400"
                />

                <label className="mb-2 block text-sm font-medium">Password</label>
                <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Type a password..."
                    className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400"
                />

                {error && <p className="mb-3 text-sm text-red-500">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-gradient-to-r from-[#8f7ff8] to-[#6a5cf5] py-3 font-medium text-white transition hover:opacity-90"
                >
                    {loading ? "Signing in..." : "Log in"}
                </button>
            </form>
        </div>
    );
}

export default LoginForm;