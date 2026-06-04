import { useEffect, useState } from "react";
import api from "../../api/axios";
import { showAlert } from "../../component/alert";
import { useAsyncAction } from "../../component/useAsyncAction";

interface Store {
    id: number;
    name: string;
    address: string;
    overallRating: number;
}

interface UserRating {
    storeId: number;
    rating: number;
}

export default function UserStores() {
    const [stores, setStores] = useState<Store[]>([]);
    const [userRatings, setUserRatings] = useState<UserRating[]>([]);
    const [selectedRatings, setSelectedRatings] = useState<Record<number, number>>({});
    const [search, setSearch] = useState("");

    const { loading, run } = useAsyncAction();

    useEffect(() => {
        loadStores();
        loadUserRatings();
    }, []);

    const loadStores = async () => {
        const res = await api.get("/stores");
        setStores(res.data);
    };

    const loadUserRatings = async () => {
        try {
            const res = await api.get("/user-rating");

            setUserRatings(res.data);

            setSelectedRatings(
                res.data.reduce((acc: Record<number, number>, r: UserRating) => {
                    acc[r.storeId] = r.rating;
                    return acc;
                }, {})
            );
        } catch {
            showAlert("error", "Failed to load ratings");
        }
    };

    const submitRating = async (storeId: number, rating: number) => {
        const hasRated = userRatings.some((r) => r.storeId === storeId);

        if (hasRated) {
            await api.put(`/ratings/updateRatings/${storeId}`, { rating });
            showAlert("success", "Rating Updated");
        } else {
            await api.post("/ratings", { storeId, rating });
            showAlert("success", "Rating Submitted");
        }

        await loadStores();
        await loadUserRatings();
    };

    const filtered = stores.filter(
        (s) =>
            s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.address.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
                Stores
            </h1>

            {/* Search */}
            <input
                className="w-full mb-6 px-4 py-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Search stores..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {filtered.map((store) => {
                    const selected = selectedRatings[store.id];
                    const hasRated = userRatings.some((r) => r.storeId === store.id);

                    return (
                        <div
                            key={store.id}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition"
                        >
                            {/* Store Info */}
                            <h2 className="text-lg font-semibold text-gray-800">
                                {store.name}
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                {store.address}
                            </p>

                            <p className="mt-3 text-sm text-gray-600">
                                ⭐ Overall:{" "}
                                <span className="font-semibold text-indigo-600">
                                    {store.overallRating}
                                </span>
                            </p>

                            <p className="text-sm text-gray-600">
                                Your rating:{" "}
                                <span className="font-semibold">
                                    {selected ?? "Not rated"}
                                </span>
                            </p>

                            {/* Rating Buttons */}
                            <div className="flex gap-2 mt-4">
                                {[1, 2, 3, 4, 5].map((r) => (
                                    <button
                                        key={r}
                                        onClick={() =>
                                            setSelectedRatings((prev) => ({
                                                ...prev,
                                                [store.id]: r,
                                            }))
                                        }
                                        className={`w-10 h-10 rounded-lg text-sm font-medium transition ${selected === r
                                                ? "bg-indigo-600 text-white"
                                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                            }`}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </div>

                            {/* Submit Button */}
                            <button
                                disabled={loading || !selected}
                                onClick={() =>
                                    run(store.id, async () =>
                                        submitRating(store.id, selected!)
                                    )
                                }
                                className="mt-4 w-full py-2 rounded-xl bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium transition"
                            >
                                {loading
                                    ? "Submitting..."
                                    : hasRated
                                        ? "Update Rating"
                                        : "Submit Rating"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}