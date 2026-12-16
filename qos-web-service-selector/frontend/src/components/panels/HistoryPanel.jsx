function HistoryPanel(loading, error, history) {
    if (loading) {
        return (
            <p className="text-slate-500">Loading previous results...</p>
        );
    }

    if (error) {
        return (
            <p className="text-red-500">{error}</p>
        );
    }

    if (!history) {
        return (
            <p className="text-slate-500">AAAAAAAAAAAAAAAAAAAAA</p>
        );
    }
}

export default HistoryPanel;