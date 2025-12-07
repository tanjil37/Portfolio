import React from 'react';

const TechTicker = () => {
    return (
        <div className="w-full bg-primary py-4 overflow-hidden">
            <div className="flex space-x-12 animate-marquee whitespace-nowrap items-center text-black font-bold text-sm uppercase tracking-wider">
                <span className="flex items-center gap-2">
                    <i className="fab fa-react text-xl"></i> React.js
                </span>
                <span className="text-lg">✦</span>
                <span className="flex items-center gap-2">
                    <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">N</span>
                    Next.js
                </span>
                <span className="text-lg">✦</span>
                <span className="flex items-center gap-2">
                    <i className="fab fa-node-js text-xl"></i> Node.js
                </span>
                <span className="text-lg">✦</span>
                <span className="flex items-center gap-2">
                    <i className="fas fa-leaf text-xl"></i> MongoDB
                </span>
                <span className="text-lg">✦</span>
                <span className="flex items-center gap-2">
                    <i className="fas fa-wind text-xl"></i> Tailwind CSS
                </span>
                <span className="text-lg">✦</span>
                {/* Duplicate Content for smoother marquee if needed, or rely on looped animation from single set if wide enough.
            Original HTML duplicated it. I'll duplicate it once here too. */}
                <span className="flex items-center gap-2">
                    <i className="fab fa-react text-xl"></i> React.js
                </span>
                <span className="text-lg">✦</span>
                <span className="flex items-center gap-2">
                    <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">N</span>
                    Next.js
                </span>
                <span className="text-lg">✦</span>
                <span className="flex items-center gap-2">
                    <i className="fab fa-node-js text-xl"></i> Node.js
                </span>
                <span className="text-lg">✦</span>
                <span className="flex items-center gap-2">
                    <i className="fas fa-leaf text-xl"></i> MongoDB
                </span>
            </div>
        </div>
    );
};

export default TechTicker;
