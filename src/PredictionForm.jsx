import React, { useState } from 'react';
import { OPTIONS, FUEL_TYPE_DESCRIPTIONS } from './constants/options';

const PredictionForm = ({ onPredict }) => {
    const [formData, setFormData] = useState({
        'Make': 'ACURA',
        'Vehicle Class': 'COMPACT',
        'Engine Size(L)': 2.0,
        'Cylinders': 4,
        'Transmission': 'AS5',
        'Fuel Type': 'Z',
        'Fuel Consumption City (L/100 km)': 8.5,
        'Fuel Consumption Hwy (L/100 km)': 6.5,
        'Fuel Consumption Comb (L/100 km)': 7.5
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const numericData = {
                ...formData,
                'Engine Size(L)': parseFloat(formData['Engine Size(L)']),
                'Cylinders': parseInt(formData['Cylinders']),
                'Fuel Consumption City (L/100 km)': parseFloat(formData['Fuel Consumption City (L/100 km)']),
                'Fuel Consumption Hwy (L/100 km)': parseFloat(formData['Fuel Consumption Hwy (L/100 km)']),
                'Fuel Consumption Comb (L/100 km)': parseFloat(formData['Fuel Consumption Comb (L/100 km)']),
            };

            const baseUrl = import.meta.env.VITE_API_URL;
            const response = await fetch(`${baseUrl}/api/predict`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(numericData),
            });

            if (!response.ok) {
                throw new Error('Prediction failed');
            }

            const result = await response.json();
            onPredict(result);
        } catch (err) {
            setError('Failed to get prediction. Ensure backend is running.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const inputClasses = "w-full p-2.5 bg-black/20 border border-white/10 rounded-xl text-white font-inherit text-sm transition-all duration-300 focus:outline-none focus:border-[#00ff88] focus:bg-black/40 focus:ring-4 focus:ring-[#00ff88]/10";
    const labelClasses = "block text-[#a0a0b0] mb-2 text-sm font-medium";

    return (
        <div className="p-6 md:p-10 bg-white/3 backdrop-blur-[30px] border border-white/10 rounded-[20px] md:rounded-[24px] w-full max-w-5xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] animate-[fadeIn_0.5s_ease-out] my-2 mx-auto">
            <h2 className="text-xl md:text-3xl text-white mb-6 border-b border-white/10 pb-4 font-bold tracking-wide leading-relaxed ">Vehicle Details</h2>
            {error && <div className="text-[#ff4d4d] bg-[#ff4d4d]/10 p-3 rounded-xl mb-4 border border-[#ff4d4d]/20 flex items-center gap-2 justify-center"><span className="text-lg">⚠️</span> {error}</div>}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">

                <div className="md:col-span-1">
                    <label className={labelClasses}>Make</label>
                    <select name="Make" value={formData.Make} onChange={handleChange} className={inputClasses}>
                        {OPTIONS.Make.map(opt => <option key={opt} value={opt} className="bg-[#0f0f1a] text-white">{opt}</option>)}
                    </select>
                </div>

                <div className="md:col-span-1">
                    <label className={labelClasses}>Vehicle Class</label>
                    <select name="Vehicle Class" value={formData['Vehicle Class']} onChange={handleChange} className={inputClasses}>
                        {OPTIONS['Vehicle Class'].map(opt => <option key={opt} value={opt} className="bg-[#0f0f1a] text-white">{opt}</option>)}
                    </select>
                </div>

                <div className="md:col-span-1">
                    <label className={labelClasses}>Transmission</label>
                    <select name="Transmission" value={formData.Transmission} onChange={handleChange} className={inputClasses}>
                        {OPTIONS.Transmission.map(opt => <option key={opt} value={opt} className="bg-[#0f0f1a] text-white">{opt}</option>)}
                    </select>
                </div>

                <div className="md:col-span-1">
                    <label className={labelClasses}>Fuel Type</label>
                    <select name="Fuel Type" value={formData['Fuel Type']} onChange={handleChange} className={inputClasses}>
                        {OPTIONS['Fuel Type'].map(opt => <option key={opt} value={opt} className="bg-[#0f0f1a] text-white">
                            {opt} - {FUEL_TYPE_DESCRIPTIONS[opt] || ''}
                        </option>)}
                    </select>
                </div>

                <div className="md:col-span-1">
                    <label className={labelClasses}>Engine Size (L)</label>
                    <input type="number" step="0.1" name="Engine Size(L)" value={formData['Engine Size(L)']} onChange={handleChange} className={inputClasses} />
                </div>

                <div className="md:col-span-1">
                    <label className={labelClasses}>Cylinders</label>
                    <input type="number" name="Cylinders" value={formData.Cylinders} onChange={handleChange} className={inputClasses} />
                </div>

                <div className="md:col-span-2 border-t border-white/10 pt-4 mt-2">
                    <h3 className="text-lg text-white/70 mb-4 font-semibold uppercase tracking-wider text-center">Fuel Consumption Stats</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className={labelClasses}>City (L/100km)</label>
                            <input type="number" step="0.1" name="Fuel Consumption City (L/100 km)" value={formData['Fuel Consumption City (L/100 km)']} onChange={handleChange} className={inputClasses} />
                        </div>

                        <div>
                            <label className={labelClasses}>Highway (L/100km)</label>
                            <input type="number" step="0.1" name="Fuel Consumption Hwy (L/100 km)" value={formData['Fuel Consumption Hwy (L/100 km)']} onChange={handleChange} className={inputClasses} />
                        </div>

                        <div>
                            <label className={labelClasses}>Combined (L/100km)</label>
                            <input type="number" step="0.1" name="Fuel Consumption Comb (L/100 km)" value={formData['Fuel Consumption Comb (L/100 km)']} onChange={handleChange} className={inputClasses} />
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 mt-6 flex justify-center w-full">
                    <button type="submit" className="w-full md:w-2/3 py-3 bg-linear-to-r from-[#00ff88] to-[#00bfff] border-none rounded-2xl text-[#0f0f1a] font-bold text-lg tracking-wider cursor-pointer transition-all duration-300 relative overflow-hidden hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,255,136,0.3)] active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed group" disabled={loading}>
                        {loading ? (
                            <span className="flex items-center justify-center gap-3">
                                <svg className="animate-spin h-6 w-6 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Calculating...
                            </span>
                        ) : (
                            <span className="group-hover:tracking-widest transition-all duration-300">PREDICT EMISSIONS</span>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PredictionForm;
