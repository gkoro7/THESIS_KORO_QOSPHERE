import { useState } from "react";
import {HistoryIcon, Info, User} from "lucide-react";
import qosphereLogo from "../../assets/qosphere.png";
import InfoPopUp from "../layout/InfoPopUp.jsx";
import Profile from "./Profile.jsx";

function TopNavbar() {
    const [isPopupOpen, setPopupOpen] = useState(false);
    const [isProfileOpen, setProfileOpen] = useState(false);

    return (
        <>
            <header className="flex h-[92px] items-center justify-between rounded-[28px] bg-white px-8 shadow-lg">
                <div className="flex h-[56px] items-center overflow-hidden">
                    <img
                        src={qosphereLogo}
                        alt="QoSphere logo"
                        className="h-[120px] w-auto object-contain"
                    />
                </div>

                <div className="flex flex-1 items-center justify-end gap-4">
                    <button
                        onClick={() => setPopupOpen(true)}
                        className="rounded-full p-2 transition hover:bg-slate-100"
                    >
                        <Info size={34} strokeWidth={2} />
                    </button>

                    <button
                        onClick={() => setProfileOpen(true)}
                        className="rounded-full p-2 transition hover:bg-slate-100">
                        <User size={34} strokeWidth={2} />
                    </button>
                </div>
            </header>

            <InfoPopUp
                isOpen={isPopupOpen}
                onClose={() => setPopupOpen(false)}
            />
            <Profile
                isOpen={isProfileOpen}
                onClose={() => setProfileOpen(false)}
            />
        </>
    );
}

export default TopNavbar;