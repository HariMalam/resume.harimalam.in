import React from "react";

type ProjectEntryProps = {
    title: string;
    description: string[];
    tags?: string[];
};

export const ProjectEntry: React.FC<ProjectEntryProps> = ({ title, description, tags }) => (
    <div className="project-entry">
        <div className="flex items-center mb-1">
            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>

            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        <ul className="list-none pl-0 mb-2">
            {description.map((desc, idx) => (
                <li key={idx} className="text-gray-600 leading-relaxed mb-1">{desc}</li>
            ))}
        </ul>
        {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag, idx) => (
                    <span
                        key={idx}
                        className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        )}
    </div>
);