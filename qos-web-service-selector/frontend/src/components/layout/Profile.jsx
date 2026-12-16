import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../../services/api";

function Profile({ isOpen, onClose }) {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return;

        const token = sessionStorage.getItem("token");

        if (!token) {
            setProfile(null);
            setError("");
            setLoading(false);
            return;
        }

        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError("");
                const data = await getCurrentUser();
                setProfile(data);
            } catch (err) {
                console.error(err);
                setError("Failed to load profile.");
                setProfile(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [isOpen]);

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        setProfile(null);
        setError("");
        onClose();
        navigate("/");
    };

    const handleAuthClick = () => {
        onClose();
        navigate("/auth");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                <h2 className="text-2xl font-semibold text-slate-900">Profile</h2>

                {loading ? (
                    <p className="mt-3 text-slate-600">Loading profile...</p>
                ) : error ? (
                    <p className="mt-3 text-red-500">{error}</p>
                ) : profile ? (
                    <>
                        <p className="mt-3 text-slate-600 font-semibold">
                            ID: {profile.id} <br />
                            Username: {profile.username} <br />
                            E-Mail: {profile.email}
                        </p>

                    </>
                ) : (
                    <>
                        <p className="mt-3 text-slate-600 font-semibold">
                            You are using QoSphere as a guest. Log in or create an account for unlimited searches.
                        </p>
                    </>
                )}

                <div className="mt-6 gap-3 flex justify-end">

                    {profile ? (

                        <button
                            onClick={handleLogout}
                            className="mt-4 rounded-lg bg-red-500 px-4 py-2 font-medium text-white transition hover:bg-red-600"
                        >
                            Logout
                        </button>
                    ) : (
                        <button
                            onClick={handleAuthClick}
                            className="rounded-xl bg-gradient-to-r from-[#8f7ff8] to-[#6a5cf5] px-6 py-3 font-semibold text-white transition hover:opacity-90"
                        >
                            Log In / Register
                        </button>
                    )}
                    <button
                        onClick={onClose}
                        className="rounded-xl bg-violet-500 px-5 py-3 font-medium text-white transition hover:bg-violet-600"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Profile;