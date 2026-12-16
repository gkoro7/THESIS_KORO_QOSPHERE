import { METRICS, formatMetric } from "../../config/metrics";

function ServiceDetailsPanel({
                                 service,
                                 comparedService,
                                 compareMode,
                                 comparisonCandidates,
                                 onReset,
                                 onCompare,
                                 onSelectComparedService,
                             }) {
    if (!service) return null;

    const rows = METRICS.map((m) => ({
        label: m.label,
        value: formatMetric(m, service[m.key]),
    }));

    return (
        <section className="rounded-[28px] bg-white p-8 shadow-lg">
            <h2 className="text-center text-3xl font-semibold text-slate-900">
                {service.serviceName}
            </h2>

            <div className="mt-8 space-y-4">
                {rows.map((row) => (
                    <div
                        key={row.label}
                        className="grid grid-cols-[1fr_auto] items-center gap-6"
                    >
            <span className="text-[22px] font-semibold text-slate-900">
              {row.label}:
            </span>
                        <span className="text-[22px] text-slate-700">{row.value}</span>
                    </div>
                ))}
            </div>

            {compareMode && (
                <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="mb-3 text-sm font-semibold text-slate-700">
                        Select a nearby service to compare
                    </p>

                    <div className="space-y-2">
                        {comparisonCandidates.map((candidate) => (
                            <button
                                key={candidate.serviceId}
                                onClick={() => onSelectComparedService(candidate)}
                                className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-left shadow-sm transition hover:bg-violet-50"
                            >
                <span className="font-medium text-slate-900">
                  {candidate.serviceName}
                </span>
                                <span className="text-sm text-slate-500">
                  distance: {candidate.finalScore?.toFixed(3)}
                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {comparedService && (
                <p className="mt-6 text-center text-sm text-slate-600">
                    Comparing with <span className="font-semibold">{comparedService.serviceName}</span>
                </p>
            )}

            <div className="mt-10 flex justify-center gap-4">
                <button
                    onClick={onReset}
                    className="rounded-xl bg-violet-500 px-8 py-3 text-lg font-semibold text-white hover:bg-violet-600"
                >
                    Reset
                </button>

                <button
                    onClick={onCompare}
                    className="rounded-xl bg-violet-500 px-8 py-3 text-lg font-semibold text-white hover:bg-violet-600"
                >
                    Compare
                </button>
            </div>
        </section>
    );
}

export default ServiceDetailsPanel;