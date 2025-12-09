# CO2 Emission Predictor

A modern web application designed to estimate the carbon footprint of vehicles based on their specifications. This project aligns with **UN Sustainable Development Goal 13: Climate Action**, helping users make more informed, eco-friendly decisions.

## 🌍 Purpose
Transport accounts for a significant portion of global greenhouse gas emissions. This tool provides a simple, interactive way to understand how different vehicle factors (engine size, fuel type, transmission, etc.) contribute to CO2 emissions.

## ✨ Features
- **Accurate Predictions**: Uses a trained Machine Learning model (Random Forest) to estimate CO2 emissions (g/km).
- **Interactive Form**: Easy-to-use input fields for Make, Vehicle Class, Transmission, Fuel Type, and more.
- **Real-time Feedback**: Visual feedback (Low, Moderate, High footprint) based on the predicted emissions.
- **Modern UI**: Fully responsive, glassmorphism-inspired design built with Tailwind CSS.

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite
- **Styling**: Tailwind CSS, CSS Modules
- **Backend API**: Python (Flask/FastAPI) with Scikit-learn (implied)
- **Deployment**: Vercel / Netlify (Frontend)

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- Backend API running (see backend repo instructions)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/veegestable/Co2.git
   ```
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
