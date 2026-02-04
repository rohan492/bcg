import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Legend,
  Tooltip,
} from "chart.js";

import { Line } from "react-chartjs-2";

const leftEdgeBorder = {
  id: "leftEdgeBorder",
  afterDraw(chart) {
    const { ctx, chartArea } = chart;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(chartArea.left, chartArea.top);
    ctx.lineTo(chartArea.left, chartArea.bottom);
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  },
};


ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Legend,
  Tooltip,
  leftEdgeBorder
);

const data = {
  labels: ["Product 1", "Product 2", "Product 3", "Product 4"],
  datasets: [
    {
      label: "Product Demand",
      data: [2023, 2021, 2020.8, 2022.4],
      borderColor: "#9747FF",
      backgroundColor: "#9747FF",
      tension: 0.45,
      borderWidth: 2,
      pointRadius: 0,
    },
    {
      label: "Selling Price",
      data: [2023.4, 2021, 2021.3, 2023],
      borderColor: "#48D1B7",
      backgroundColor: "#48D1B7",
      tension: 0.45,
      borderWidth: 2,
      pointRadius: 0,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,

  interaction: {
    mode: "index",
    intersect: false,
    axis: "x"
  },

  elements: {
    line: {
      cubicInterpolationMode: "monotone",
      tension: 0.45
    }
  },

  plugins: {
    legend: {
      position: "bottom",
      labels: {
        color: "rgba(255,255,255,0.7)",
        usePointStyle: true,
        pointStyle: "circle",
      },
    },
    tooltip: {
      enabled: true,
      backgroundColor: "#111",
      titleColor: "#fff",
      bodyColor: "#ddd",
      borderColor: "rgba(255,255,255,0.15)",
      borderWidth: 1,
      padding: 12,
      displayColors: true,
    },
  },

  scales: {
    x: {
      offset: true,
      ticks: {
        color: "rgba(255,255,255,0.7)",
      },
      grid: {
        display: false
      },
      border: {
        display: true,
        color: "rgba(255,255,255,0.25)",
        width: 1.2
      }
    },
    y: {
      ticks: {
        color: "rgba(255,255,255,0.7)",
      },
      grid: {
        color: "rgba(255,255,255,0.12)",
      },
    },
  },
};

export default function ProductChart() {
  return (
    <div
      style={{
        width: "100%",
        background: "#000",
        padding: "20px",
        height: "450px",
        borderRadius: "12px",
      }}
    >
      <Line data={data} options={options} />
    </div>
  );
}
