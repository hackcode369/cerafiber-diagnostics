// frontend/src/components/TelemetryChart.js
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

function TelemetryChart({ telemetry }) {
  const labels = telemetry.map(item => item.timestamp);

  const tempData = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: telemetry.map(item => item.temp_C),
        borderColor: 'red',
        tension: 0.3,
      },
    ],
  };

  const stressData = {
    labels,
    datasets: [
      {
        label: 'Stress (MPa)',
        data: telemetry.map(item => item.stress_MPa),
        borderColor: 'blue',
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="grid gap-4">
      <div>
        <h2 className="font-semibold mb-2">Temperature</h2>
        <Line data={tempData} />
      </div>
      <div>
        <h2 className="font-semibold mb-2">Stress</h2>
        <Line data={stressData} />
      </div>
    </div>
  );
}

export default TelemetryChart;
