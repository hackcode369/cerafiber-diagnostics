// frontend/src/components/Dashboard.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

import TelemetryChart from './TelemetryChart';

// after axios response
axios.get('http://localhost:8000/telemetry/latest').then(res => {
  setData(res.data);
  // add .csv fetch logic for full telemetry chart data if needed
});

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/telemetry/latest').then(res => {
      setData(res.data);
    });
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Cerafiber AI Dashboard</h1>
      {data && (
        <div className="mt-4">
          <p><strong>Status:</strong> {data.status}</p>
          <p><strong>Confidence:</strong> {data.confidence}</p>
          <p><strong>Joule Threshold:</strong> {data.joule_threshold} J</p>
          <p><strong>Temperature:</strong> {data.telemetry.temp_C} °C</p>
          <p><strong>Stress:</strong> {data.telemetry.stress_MPa} MPa</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
