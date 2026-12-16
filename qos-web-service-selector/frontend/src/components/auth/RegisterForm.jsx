import { useState } from "react";
import { registerUser, verifyUser, resendVerificationCode } from "../../services/api";

function RegisterForm({ onSwitchToLogin }) {
    const [step, setStep] = useState("register");
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [pendingEmail, setPendingEmail] = useState("");
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const getErrorMessage = async (err, fallback) => {
        try {
            if (err?.response?.data) return err.response.data;
            if (err?.message) return err.message;
            return fallback;
        } catch {
            return fallback;
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            await registerUser(form);
            setPendingEmail(form.email);
            setCode("");
            setStep("verify");
            setSuccess("Account created. Enter the verification code sent to your email.");
        } catch (err) {
            console.error(err);
            setError(await getErrorMessage(err, "Registration failed. Please try again."));
        } finally {
            setLoading(false);
        }
    };

    const handleVerifySubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            await verifyUser({
                email: pendingEmail,
                verificationCode: code.trim(),
            });

            setSuccess("Account verified! You can now log in.");
        } catch (err) {
            console.error(err);
            setError(await getErrorMessage(err, "Invalid or expired code. Please try again."));
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            await resendVerificationCode(pendingEmail);
            setCode("");
            setSuccess("A new code has been sent to your email.");
        } catch (err) {
            console.error(err);
            setError(await getErrorMessage(err, "Failed to resend code. Try again later."));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-[420px] items-center justify-between gap-10 rounded-[28px] bg-gradient-to-b from-[#8f7ff8] to-[#4a42b0] px-10 py-10">
            <div className="flex-1">
                <div className="relative inline-block">
                    <span className="absolute left-10 bottom-0 h-7 w-full bg-[#2f2f57]" />
                    <span className="relative left-10 text-9xl font-black italic uppercase tracking-tighter text-white">
                        {step === "register" ? "REGISTER" : "VERIFY"}
                    </span>
                </div>

                <p className="mt-4 max-w-sm text-sm text-white/85">
                    {step === "register" ? (
                        <>
                            Create your account now!
                            <br />
                            Fill the form with your info & get started!
                        </>
                    ) : (
                        <>
                            Check your inbox!
                            <br />
                            Enter the code we sent to {pendingEmail}.
                        </>
                    )}
                </p>

                {step === "register" && (
                    <div className="mt-6 flex items-center gap-3 text-sm text-white/85">
                        <span>Already have an Account?</span>
                        <button
                            type="button"
                            onClick={onSwitchToLogin}
                            className="rounded-lg bg-white px-4 py-2 font-medium text-slate-800"
                        >
                            Log In
                        </button>
                    </div>
                )}

                {step === "verify" && (
                    <div className="mt-6 flex items-center gap-3">
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={loading}
                            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-800 disabled:opacity-60"
                        >
                            Resend code
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setStep("register");
                                setCode("");
                                setError("");
                                setSuccess("");
                            }}
                            className="rounded-lg border border-white/40 px-4 py-2 text-sm font-medium text-white"
                        >
                            Back
                        </button>
                    </div>
                )}
            </div>

            {step === "register" ? (
                <form
                    onSubmit={handleRegisterSubmit}
                    className="w-full max-w-[300px] rounded-2xl bg-white p-6 shadow-lg"
                >
                    <label className="mb-2 block text-sm font-medium">Username</label>
                    <input
                        name="username"
                        type="text"
                        value={form.username}
                        onChange={handleChange}
                        placeholder="Type your desired username..."
                        className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400"
                    />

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
                    {success && <p className="mb-3 text-sm text-green-600">{success}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-gradient-to-r from-[#8f7ff8] to-[#6a5cf5] py-3 font-medium text-white transition hover:opacity-90 disabled:opacity-60"
                    >
                        {loading ? "Creating account..." : "Register"}
                    </button>
                </form>
            ) : (
                <form
                    onSubmit={handleVerifySubmit}
                    className="w-full max-w-[300px] rounded-2xl bg-white p-6 shadow-lg"
                >
                    <label className="mb-2 block text-sm font-medium">Verification Code</label>
                    <input
                        name="code"
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Enter the code..."
                        className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400"
                    />

                    {error && <p className="mb-3 text-sm text-red-500">{error}</p>}
                    {success && <p className="mb-3 text-sm text-green-600">{success}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-gradient-to-r from-[#8f7ff8] to-[#6a5cf5] py-3 font-medium text-white transition hover:opacity-90 disabled:opacity-60"
                    >
                        {loading ? "Verifying..." : "Register"}
                    </button>
                </form>
            )}
        </div>
    );
}

export default RegisterForm;