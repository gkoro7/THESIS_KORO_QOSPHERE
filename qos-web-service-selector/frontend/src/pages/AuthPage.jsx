import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AuthNavbar from "../components/layout/AuthNavbar";
import WelcomeScreen from "../components/auth/WelcomeScreen";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";

function AuthPage() {
    const [view, setView] = useState("welcome");
    const navigate = useNavigate();

    const handleGuest = () => {
        sessionStorage.setItem("guest", "true");
        navigate("/dashboard");
    };

    return (
        <div className="min-h-screen bg-[#1f1f21] px-6 py-6">
            <div className="mx-auto max-w-[1280px]">
                <AuthNavbar />

                <div className="mt-6 rounded-[36px] bg-gradient-to-b from-[#2b2b2f] to-[#2e3470] p-8 shadow-2xl">
                    {view !== "welcome" && (
                        <button
                            type="button"
                            onClick={() => setView("welcome")}
                            className="mb-4 flex items-center gap-2 rounded-xl px-3 py-2 font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
                        >
                            <ArrowLeft size={20} strokeWidth={2} />
                            Back
                        </button>
                    )}

                    {view === "welcome" && (
                        <WelcomeScreen
                            onLogin={() => setView("login")}
                            onRegister={() => setView("register")}
                            onGuest={handleGuest}
                        />
                    )}

                    {view === "login" && (
                        <LoginForm onSwitchToRegister={() => setView("register")} />
                    )}

                    {view === "register" && (
                        <RegisterForm onSwitchToLogin={() => setView("login")} />
                    )}
                </div>
            </div>
        </div>
    );
}

export default AuthPage;