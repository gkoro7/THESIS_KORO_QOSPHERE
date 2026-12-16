import qosphereLogo from "../../assets/qosphere.png";

function AuthNavbar() {
    return (
        <header className="flex h-[92px] items-center justify-center rounded-[28px] bg-white px-8 shadow-lg">
            <div className="flex h-[56px] items-center justify-center overflow-hidden">
                <img
                    src={qosphereLogo}
                    alt="QoSphere logo"
                    className="h-[120px] w-auto object-contain"
                />
            </div>
        </header>
    );
}

export default AuthNavbar;