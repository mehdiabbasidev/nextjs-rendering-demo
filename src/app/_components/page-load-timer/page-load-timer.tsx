"use client";
import { useEffect, useState } from "react";

export default function PageLoadTimer() {
    const [loadTime, setLoadTime] = useState<number | null>(null);

    useEffect(() => {
        setLoadTime(performance.now());
    }, []);

    return (
        <div className="bg-yellow-100 text-gray-800 p-3 rounded-md text-center my-4">
            {loadTime && (
                <p>
                    ⏱ زمان بارگذاری کامل صفحه:{" "}
                    <strong>{(loadTime / 1000).toFixed(2)} ثانیه</strong>
                </p>
            )}
        </div>
    );
}
