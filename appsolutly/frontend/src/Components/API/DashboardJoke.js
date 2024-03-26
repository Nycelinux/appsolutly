import React, {useEffect, useState} from "react";
import {getSomeJoke} from "./geekJoke";

export default function DashboardJoke() {
    const [joke, setJoke] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getJoke();
    }, []);

    const getJoke = async () => {
        try {
            const response = await getSomeJoke();
            if (response.joke != null) {
                setJoke(response.joke);
            } else {
                setError("Failed to fetch joke.");
            }
        } catch (error) {
            setError("Failed to fetch joke.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Joke for geeks</h1>
            {loading ? (
                <div className="w-full flex justify-center items-center">
                    <span className="loading loading-spinner"></span>
                </div>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <div className="border border-gray-200 rounded-md p-10 mt-10">
                    <p>{joke}</p>
                </div>
            )}
        </div>
    );
}
