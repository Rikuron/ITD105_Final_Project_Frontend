import React from 'react';

const ResultCard = ({ result }) => {
    // result expects: { prediction: number } from the API
    const emission = result?.prediction;

    if (!emission) return null;

    let indicatorClass = "bg-[#00ff88]/15 text-[#00ff88] border-[#00ff88]/30"; // low default
    let indicatorText = "Low Carbon Footprint";

    if (emission > 250) {
        indicatorClass = "bg-[#ff4d4d]/15 text-[#ff4d4d] border-[#ff4d4d]/30";
        indicatorText = "High Carbon Footprint";
    } else if (emission > 200) {
        indicatorClass = "bg-[#ffc800]/15 text-[#ffc800] border-[#ffc800]/30";
        indicatorText = "Moderate Carbon Footprint";
    }

    return (
        <div className="bg-white/[0.03] backdrop-blur-[30px] border border-white/10 rounded-[20px] md:rounded-[24px] p-6 text-center w-full max-w-[400px] shadow-[0_30px_60px_rgba(0,0,0,0.5)] self-start animate-[slideIn_0.5s_ease-out]">
            <h3 className="text-[#a0a0b0] mb-4 text-base uppercase tracking-[2px]">Estimated CO2 Emissions</h3>
            <div className="text-5xl font-extrabold m-0 leading-none bg-gradient-to-br from-white to-[#a0a0b0] bg-clip-text text-transparent">
                {Math.round(emission)}
                <span className="text-xl text-[#a0a0b0] block mt-1 font-normal">g/km</span>
            </div>

            <div className={`mt-6 p-3 rounded-xl font-semibold inline-block w-full border ${indicatorClass}`}>
                {indicatorText}
            </div>
        </div>
    );
};

export default ResultCard;
