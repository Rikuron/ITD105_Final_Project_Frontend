import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="mb-20 min-h-screen w-full bg-[#0f0f1a] text-white font-['Outfit'] flex flex-col overflow-x-hidden bg-[radial-gradient(circle_at_10%_20%,rgba(0,255,136,0.1)_0%,transparent_20%),radial-gradient(circle_at_90%_80%,rgba(0,191,255,0.1)_0%,transparent_20%)]">
            <header className="p-2 text-center relative z-10 mb-4 pt-4 md:pt-6">
                <h1 className="text-3xl md:text-5xl font-extrabold m-0 bg-gradient-to-br from-[#00ff88] to-[#00bfff] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,255,136,0.3)] leading-tight pb-1">CO2 Emission Predictor</h1>
                <p className="text-[#a0a0b0] text-base md:text-lg font-light px-4">SDG 13: Climate Action - Estimate Vehicle Carbon Footprint</p>
            </header>
            <main className="flex-1 flex justify-center items-start p-4 md:p-8 pb-24 gap-8 flex-wrap">
                {children}
            </main>
        </div>
    );
};

export default Layout;
