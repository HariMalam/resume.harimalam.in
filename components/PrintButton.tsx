'use client';
import { Download } from 'lucide-react';

const PrintButton: React.FC = () => {
    const handlePrint = () => {
        window.print();
    };

    return (
        <button
            onClick={handlePrint}
            className="no-print fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center z-50 transition-transform transform hover:scale-110"
            aria-label="Download or Print Resume"
        >
            <Download className="w-8 h-8" />
        </button>
    );
};

export default PrintButton;