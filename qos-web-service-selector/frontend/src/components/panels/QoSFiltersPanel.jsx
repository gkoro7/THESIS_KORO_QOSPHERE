import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getQoSRanges } from "../../services/api";
import { METRICS } from "../../config/metrics";

const TOTAL_FIELDS = METRICS.map((m) => m.key);
const GUEST_SEARCH_LIMIT = 2;

function QoSFiltersPanel({ onSearch, loading, isGuest }) {
    const navigate = useNavigate();
    const [ranges, setRanges] = useState(null);
    const [filters, setFilters] = useState(() =>
        Object.fromEntries(METRICS.map((m) => [m.key, 0]))
    );

    const [touched, setTouched] = useState({});
    const [showConfirm, setShowConfirm] = useState(false);

    const [guestMessage, setGuestMessage] = useState(null);
    const [guestBlocked, setGuestBlocked] = useState(false);

    const getGuestSearchCount = () =>
        Number(sessionStorage.getItem("guestSearchCount") || 0);

    const incrementGuestSearchCount = () => {
        const next = getGuestSearchCount() + 1;
        sessionStorage.setItem("guestSearchCount", String(next));
        return next;
    };

    const proceedWithSearch = () => {
        onSearch(filters);
    };

    useEffect(() => {
        getQoSRanges().then((data) => {
            setRanges(data);
            setFilters(
                Object.fromEntries(METRICS.map((m) => [m.key, data[m.key]?.min ?? 0]))
            );
        });
    }, []);

    const handleChange = (key, value) => {
        setFilters((prev) => ({
            ...prev,
            [key]: Number(value),
        }));
        setTouched((prev) => ({
            ...prev,
            [key]: true,
        }));
    };

    const touchedCount = Object.keys(touched).length;
    const allTouched = touchedCount === TOTAL_FIELDS.length;

    const runGuestCheckAndSearch = () => {
        if (isGuest) {
            const currentCount = getGuestSearchCount();

            if (currentCount >= GUEST_SEARCH_LIMIT) {
                setGuestBlocked(true);
                return;
            }

            const newCount = incrementGuestSearchCount();
            const message =
                `That's search no${newCount} out of your ${GUEST_SEARCH_LIMIT} free searches as a guest. ` +
                (newCount === GUEST_SEARCH_LIMIT ? "That is your last search." : "");

            setGuestMessage(message);
        }

        proceedWithSearch();
    };

    const handleSearchClick = () => {
        if (!allTouched) {
            setShowConfirm(true);
        } else {
            runGuestCheckAndSearch();
        }
    };

    const confirmSearch = () => {
        setShowConfirm(false);
        runGuestCheckAndSearch();
    };

    const sliderFields = ranges
        ? METRICS.filter((m) => ranges[m.key]).map((m) => ({
            key: m.key,
            label: m.label,
            min: ranges[m.key].min,
            max: ranges[m.key].max,
            step: 0.1,
            suffix: m.unit,
        }))
        : [];

    const getSliderPercentage = (value, min, max) => {
        if (max === min) return 0;
        return ((value - min) / (max - min)) * 100;
    };

    return (
        <section className="relative rounded-[28px] bg-white px-10 py-8 shadow-lg">
            <h2 className="text-center text-[22px] font-semibold text-slate-900">
                QoS Filters
            </h2>

            {!ranges ? (
                <p className="mt-8 text-center text-slate-500">Loading ranges...</p>
            ) : (
                <>
                    <div className="mt-6 space-y-5">
                        {sliderFields.map((field) => {
                            const percentage = getSliderPercentage(
                                filters[field.key],
                                field.min,
                                field.max
                            );

                            return (
                                <div key={field.key}>
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="text-[18px] font-semibold text-slate-900">
                                            {field.label}
                                        </h3>

                                        <span className="rounded-lg bg-slate-100 px-3 py-1 text-base font-semibold text-slate-700">
                                        {filters[field.key].toFixed(1)}
                                            {field.suffix}
                                    </span>
                                    </div>

                                    <input
                                        type="range"
                                        min={field.min}
                                        max={field.max}
                                        step={field.step}
                                        value={filters[field.key]}
                                        onChange={(e) => handleChange(field.key, e.target.value)}
                                        style={{
                                            background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${percentage}%, #e2e8f0 ${percentage}%, #e2e8f0 100%)`,
                                        }}
                                        className="slider h-3 w-full cursor-pointer appearance-none rounded-full"
                                    />
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={handleSearchClick}
                            disabled={loading}
                            className="rounded-2xl bg-violet-500 px-8 py-3 text-2xl font-semibold text-white shadow-md transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </div>

                    {guestMessage && (
                        <div className="mt-4 rounded-xl bg-violet-50 px-4 py-3 text-center text-sm font-medium text-violet-700">
                            {guestMessage}
                        </div>
                    )}
                </>
            )}

            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
                        <h3 className="text-lg font-semibold text-slate-900">
                            Confirm search
                        </h3>
                        <p className="mt-3 text-sm text-slate-600">
                            You changed {touchedCount} out of the {TOTAL_FIELDS.length} search criteria. The
                            rest {TOTAL_FIELDS.length - touchedCount} are default. Do you wish to continue?
                        </p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => setShowConfirm(false)}
                                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmSearch}
                                className="rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-600"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {guestBlocked && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
                        <h3 className="text-lg font-semibold text-slate-900">
                            You reached search limit.
                        </h3>
                        <p className="mt-3 text-sm text-slate-600">
                            You have used {GUEST_SEARCH_LIMIT} free searches as a guest.
                            Register or Log In to continue.
                        </p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => setGuestBlocked(false)}
                                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => navigate("/auth")}
                                className="rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-600"
                            >
                                Log In / Register
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default QoSFiltersPanel;