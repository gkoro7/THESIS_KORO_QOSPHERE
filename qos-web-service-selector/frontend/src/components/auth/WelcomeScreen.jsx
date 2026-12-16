function WelcomeScreen({ onLogin, onRegister, onGuest }) {
    return (
        <div className="flex min-h-[560px] flex-col items-center justify-center rounded-[28px] bg-gradient-to-b from-white to-[#c7cbef] px-8 py-20 text-center">
            <h1 className="text-8xl tracking-tighter font-extrabold text-[#1a1a1a]">
                Welcome to <span className="italic">QoSphere!</span>
            </h1>
            <br/>
            <div className="mt-8 flex gap-4">
                <button
                    onClick={onLogin}
                    className="rounded-xl bg-gradient-to-b from-[#dfe1fb] to-[#b9beef] px-8 py-3 font-semibold text-[#1a1a1a] transition hover:opacity-90"
                >
                    Log In
                </button>
                <button
                    onClick={onRegister}
                    className="rounded-xl bg-gradient-to-r from-[#8f7ff8] to-[#6a5cf5] px-8 py-3 font-semibold text-white transition hover:opacity-90"
                >
                    Register
                </button>
            </div>

            <button
                onClick={onGuest}
                className="mt-6 text-sm font-medium text-slate-500 underline-offset-2 transition hover:text-slate-700 hover:underline"
            >
                Continue as Guest
            </button>
        </div>
    );
}

export default WelcomeScreen;