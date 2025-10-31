// src/MonthlyBarChart.js
import * as React from 'react';
import { BarChart } from '@mui/x-charts';

export default function MonthlyBarChart() {
  // Example data: monthly values
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const data = [120, 200, 150, 80, 70, 110, 130, 170, 190, 220, 240, 300];

  return (
    <div style={{ width: '100%', height: 400 }}>
      <BarChart
        xAxis={[
          {
            data: months,
            scaleType: 'band',
            // Optionally format tick labels etc
            valueFormatter: (month) => month,
            height: 40,          // space for ticks
          },
        ]}
        series={[
          {
            data: data,
            label: 'Monthly Data',
            // optionally value formatter for bar labels
            valueFormatter: (val) => `${val}`,
          },
        ]}
        height={350}
        // optional: grid lines
        grid={{ vertical: false, horizontal: true }}
        // optional: margin to adjust space
        margin={{ left: 50, bottom: 50, top: 20, right: 20 }}
      />
    </div>
  );
}
