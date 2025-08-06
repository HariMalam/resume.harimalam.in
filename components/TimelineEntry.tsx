import React from "react";

interface TimelineEntryProps {
    title: string;
    institution: string;
    date: string;
    details?: string[];
}

export const TimelineEntry: React.FC<TimelineEntryProps> = ({
    title,
    institution,
    date,
    details,
}) => (
    <div className="relative pl-6 mb-8 print:mb-4">
        {/* Timeline Dot */}
        <span className="absolute left-0 top-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow"></span>

        <div className="flex justify-between items-center flex-wrap">
            <h3 className="text-lg font-bold text-gray-900">{institution}</h3>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{date}</span>
        </div>
        <p className="text-md font-semibold text-blue-800 mt-1">{title}</p>
        {details && (
            <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                {details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                ))}
            </ul>
        )}
    </div>
);
