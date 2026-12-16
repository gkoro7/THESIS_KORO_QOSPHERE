import { METRICS, formatMetric } from "../../config/metrics";
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from "recharts";

function ComparisonPanel({ service, comparedService, ranges, loading, error }) {
    if (loading) {
        return (
            <section className="rounded-[28px] bg-white p-6 shadow-lg">
                <p className="text-slate-500">Loading comparison...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="rounded-[28px] bg-white p-6 shadow-lg">
                <p className="text-red-500">{error}</p>
            </section>
        );
    }

    if (!service) {
        return (
            <section className="rounded-[28px] bg-white p-6 shadow-lg">
                <h2 className="text-center text-2xl font-semibold text-slate-900">
                    Service Comparison
                </h2>
                <p className="mt-8 text-center text-slate-500">
                    Search for a service to see metrics and chart.
                </p>
            </section>
        );
    }

    // Κανονικοποίηση 0-100 με βάση τα min/max του dataset. Για Response Time και Latency
    // (lowerIsBetter) η κλίμακα αντιστρέφεται, ώστε μεγαλύτερη ακτίνα = καλύτερη ποιότητα.
    const toRadarValue = (metric, value) => {
        const range = ranges?.[metric.key];
        if (!range || range.max === range.min) return 0;
        const scaled = ((value - range.min) / (range.max - range.min)) * 100;
        const result = metric.lowerIsBetter ? 100 - scaled : scaled;
        return Math.max(0, Math.min(100, result));
    };

    const radarData = METRICS.map((m) => ({
        metric: m.short,
        selected: toRadarValue(m, service[m.key]),
        compared: comparedService ? toRadarValue(m, comparedService[m.key]) : null,
    }));

    return (
        <section className="rounded-[28px] bg-white p-6 shadow-lg">
            <h2 className="text-center text-2xl font-semibold text-slate-900">
                Service Comparison
            </h2>

            <div className="mt-6 h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                        <PolarGrid stroke="#dbe4f0" />
                        <PolarAngleAxis dataKey="metric" tick={{ fill: "#64748b", fontSize: 12 }} />
                        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                            name={service.serviceName}
                            dataKey="selected"
                            stroke="#8b5cf6"
                            fill="#8b5cf6"
                            fillOpacity={0.35}
                            strokeWidth={2}
                        />
                        {comparedService && (
                            <Radar
                                name={comparedService.serviceName}
                                dataKey="compared"
                                stroke="#22c55e"
                                fill="#22c55e"
                                fillOpacity={0.22}
                                strokeWidth={2}
                            />
                        )}
                    </RadarChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-700">
                    <tr>
                        <th className="px-4 py-3 text-left">Metric</th>
                        <th className="px-4 py-3 text-left text-purple-500">{service.serviceName}</th>
                        {comparedService && (
                            <th className="px-4 py-3 text-left text-emerald-400">{comparedService.serviceName}</th>
                        )}
                    </tr>
                    </thead>
                    <tbody>
                    {METRICS.map((m) => (
                        <tr key={m.key} className="border-t border-slate-200">
                            <td className="px-4 py-2">{m.label}</td>
                            <td className="px-4 py-2">{formatMetric(m, service[m.key])}</td>
                            {comparedService && (
                                <td className="px-4 py-2">{formatMetric(m, comparedService[m.key])}</td>
                            )}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default ComparisonPanel;