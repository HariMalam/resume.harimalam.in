import { ReactNode, ElementType } from "react";

interface SectionProps {
    title: string;
    children: ReactNode;
}

export const Section = ({ title, children }: SectionProps) => {
    return (
        <section className="resume-section mb-8 print:mb-6 page-break-inside-avoid">
            <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-200 pb-2 mb-4 flex items-center">
                {title}
            </h2>
            {children}
        </section>
    );
};