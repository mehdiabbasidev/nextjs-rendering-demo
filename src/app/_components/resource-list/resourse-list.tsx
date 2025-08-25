"use client";
import { useEffect, useState } from "react";

export default function ResourceList() {
    const [resources, setResources] = useState<PerformanceResourceTiming[]>([]);

    useEffect(() => {
        const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
        setResources(entries);
    }, []);

    return (
        <div className="border border-1 border-sky-300 m-8 p-2 rounded-md shadow-xs shadow-cyan-200">
            <h2 className="font-bold mb-2">Resources</h2>
            <table className="border-collapse border border-gray-300 text-sm w-full">
                <thead>
                    <tr>
                        <th className="border p-1">Name</th>
                        <th className="border p-1">Type</th>
                        <th className="border p-1">Size (KB)</th>
                        <th className="border p-1">Load Time (ms)</th>
                    </tr>
                </thead>
                <tbody>
                    {resources.map((res, i) => (
                        <tr key={i}>
                            <td className="border p-1">{res.name}</td>
                            <td className="border p-1">{res.initiatorType}</td>
                            <td className="border p-1">{Math.round(res.transferSize / 1024)}</td>
                            <td className="border p-1">{Math.round(res.duration)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
