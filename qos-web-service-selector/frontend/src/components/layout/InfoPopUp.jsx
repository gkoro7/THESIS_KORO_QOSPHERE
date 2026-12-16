const CRITERIA = [
    { name: "Response Time", unit: "ms", text: "time to send a request and receive a response. Lower is better." },
    { name: "Latency", unit: "ms", text: "time the server needs to process a request. Lower is better." },
    { name: "Availability", unit: "%", text: "share of successful invocations." },
    { name: "Successability", unit: "%", text: "share of requests that received a response." },
    { name: "Reliability", unit: "%", text: "how consistently the service responds without errors." },
    { name: "Throughput", unit: "req/s", text: "number of requests handled per second." },
];

function InfoPopUp({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
                <h2 className="text-2xl font-semibold text-slate-900">About QoSphere</h2>

                <p className="mt-3 text-slate-600">
                    QoSphere helps you find the web service that best matches your quality
                    requirements. It uses the QWS 2.0 dataset, which contains real measurements
                    for 2,383 web services.
                </p>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">How it works</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-600">
                    <li>Set your desired value for each QoS criterion using the sliders.</li>
                    <li>
                        Press <span className="font-medium text-slate-800">Search</span>. The system
                        returns the service whose values are closest to yours, treating all criteria
                        as equally important.
                    </li>
                    <li>
                        Use <span className="font-medium text-slate-800">Compare</span> to view the
                        selected service side by side with a similar one,
                        or <span className="font-medium text-slate-800">Reset</span> to start a new
                        search.
                    </li>
                </ol>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">QoS criteria</h3>
                <ul className="mt-2 space-y-1 text-slate-600">
                    {CRITERIA.map((c) => (
                        <li key={c.name}>
                            <span className="font-medium text-slate-800">{c.name}</span> ({c.unit}): {c.text}
                        </li>
                    ))}
                </ul>

                <p className="mt-5 text-sm text-slate-500">
                    Guests can perform up to 2 searches. Log in or register for unlimited access.
                </p>

                <div className="mt-6 flex justify-end">
                    <button
                        onClick={onClose}
                        className="rounded-xl bg-violet-500 px-5 py-2 font-medium text-white transition hover:bg-violet-600"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

export default InfoPopUp;
