export const METRICS = [
    { key: "responseTime", label: "Response Time", short: "Resp. Time", unit: " ms", lowerIsBetter: true },
    { key: "availability", label: "Availability", short: "Availability", unit: "%" },
    { key: "throughput", label: "Throughput", short: "Throughput", unit: " req/s" },
    { key: "successability", label: "Successability", short: "Success.", unit: "%" },
    { key: "reliability", label: "Reliability", short: "Reliability", unit: "%" },
    { key: "latency", label: "Latency", short: "Latency", unit: " ms", lowerIsBetter: true },
];

export function formatMetric(metric, value) {
    if (!metric || value === null || value === undefined) return "-";
    return `${Number(value).toFixed(1)}${metric.unit}`;
}