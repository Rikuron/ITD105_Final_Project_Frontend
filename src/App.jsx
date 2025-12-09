
import React, { useState } from 'react';
import Layout from './Layout';
import PredictionForm from './PredictionForm';
import ResultCard from './ResultCard';

function App() {
  const [result, setResult] = useState(null);

  return (
    <Layout>
      <PredictionForm onPredict={setResult} />
      {result && <ResultCard result={result} />}
    </Layout>
  );
}

export default App;
