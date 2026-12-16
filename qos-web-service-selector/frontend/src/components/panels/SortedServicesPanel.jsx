import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { getSortedServices } from "../../services/api";
import { METRICS, formatMetric } from "../../config/metrics";

function SortedServicesPanel() {
    const [metric, setMetric] = useState("responseTime");
    const [order, setOrder] = useState("asc");
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadServices = async () => {
            try {
                setLoading(true);
                setError("");
                const data = await getSortedServices(metric, order, 10);
                setServices(data);
            } catch (err) {
                console.error(err);
                setError("Could not load sorted services.");
            } finally {
                setLoading(false);
            }
        };

        loadServices();
    }, [metric, order]);

    const toggleOrder = () => {
        setOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    };

    const formatMetricValue = (value) =>
        formatMetric(METRICS.find((m) => m.key === metric), value);

    return (
        <section className="rounded-[28px] bg-white px-6 py-6 shadow-lg">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-[20px] font-semibold text-slate-900">
                    Top 10 by Metric
                </h2>

                <button
                    onClick={toggleOrder}
                    className="rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-600"
                >
                    {order === "asc" ? "Ascending" : "Descending"}
                </button>
            </div>

            <div className="mt-4">
                <select
                    value={metric}
                    onChange={(e) => setMetric(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-violet-500"
                >
                    {METRICS.map((m) => (
                        <option key={m.key} value={m.key}>
                            {m.label}
                        </option>
                    ))}
                </select>
            </div>
            <br/>
            {loading ? (
                <p className="mt-6 text-sm text-slate-500">Loading...</p>
            ) : error ? (
                <p className="mt-6 text-sm text-red-500">{error}</p>
            ) : (
                <div className="mt-6 space-y-4">
                    {services.map((service) => (
                        <div
                            key={service.serviceId}
                            className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3"
                        >
                            <div className="flex items-center gap-3">
                                <Star size={18} className="text-slate-500" />
                                <span className="text-[17px] font-medium text-slate-900">
                                    {service.serviceName}
                                </span>
                            </div>

                            <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700">
                                {formatMetricValue(service.metricValue)}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default SortedServicesPanel;