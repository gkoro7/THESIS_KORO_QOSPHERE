import { useEffect, useMemo, useState } from "react";
import TopNavbar from "../components/layout/TopNavbar";
import QoSFiltersPanel from "../components/panels/QoSFiltersPanel";
import ComparisonPanel from "../components/panels/ComparisonPanel";
import SortedServicesPanel from "../components/panels/SortedServicesPanel.jsx";
import ServiceDetailsPanel from "../components/panels/ServiceDetailsPanel";
import { getQoSRanges, getTopServices, searchClosestServices } from "../services/api";

function DashboardPage() {
    const [topServices, setTopServices] = useState([]);
    const [topLoading, setTopLoading] = useState(true);
    const [topError, setTopError] = useState("");

    const [searchResults, setSearchResults] = useState([]);
    const [selectedService, setSelectedService] = useState(null);
    const [comparedService, setComparedService] = useState(null);
    const [compareMode, setCompareMode] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [ranges, setRanges] = useState(null);

    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState("");

    const isGuest = sessionStorage.getItem("guest") === "true";

    useEffect(() => {
        getTopServices(5)
            .then((data) => {
                setTopServices(data);
                setTopLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setTopError("Could not load top services.");
                setTopLoading(false);
            });
    }, []);

    useEffect(() => {
        getQoSRanges()
            .then(setRanges)
            .catch((err) => console.error(err));
    }, []);

    const handleSearch = async (filters) => {
        try {
            setSearchLoading(true);
            setSearchError("");

            const data = await searchClosestServices(filters);

            setSearchResults(data);
            setSelectedService(data?.[0] ?? null);
            setComparedService(null);
            setHasSearched(true);
        } catch (err) {
            console.error("Search failed:", err);
            setSearchError("Could not search services.");
            setHasSearched(false);
        } finally {
            setSearchLoading(false);
        }
    };

    const comparisonCandidates = useMemo(() => {
        if (!selectedService) return [];
        return searchResults
            .filter((service) => service.serviceId !== selectedService.serviceId)
            .slice(0, 10);
    }, [searchResults, selectedService]);

    const handleStartCompare = () => {
        setCompareMode(true);
    };

    const handleSelectComparedService = (service) => {
        setComparedService(service);
        setCompareMode(false);
    };

    const handleReset = () => {
        setSelectedService(null);
        setComparedService(null);
        setSearchResults([]);
        setHasSearched(false);
        setCompareMode(false);
        setSearchError("");
    };

    return (
        <div className="min-h-screen bg-[#1f1f21] px-6 pt-6 pb-10 text-slate-900">
            <div className="mx-auto max-w-[1440px]">
                <TopNavbar />

                <div className="mt-6 rounded-[38px] bg-gradient-to-b from-[#2b2b2f] via-[#2c2f56] to-[#353c86] p-8 shadow-2xl">
                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.02fr_1.22fr_0.95fr] xl:items-stretch">
                        <div className="flex flex-col gap-6">
                            <SortedServicesPanel />
                        </div>

                        {hasSearched ? (
                            <ServiceDetailsPanel
                                service={selectedService}
                                comparedService={comparedService}
                                compareMode={compareMode}
                                comparisonCandidates={comparisonCandidates}
                                onReset={handleReset}
                                onCompare={handleStartCompare}
                                onSelectComparedService={handleSelectComparedService}
                            />
                        ) : (
                            <QoSFiltersPanel
                                onSearch={handleSearch}
                                loading={searchLoading}
                                isGuest={isGuest}
                            />

                        )}

                        <ComparisonPanel
                            service={selectedService}
                            comparedService={comparedService}
                            ranges={ranges}
                            loading={searchLoading}
                            error={searchError}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;