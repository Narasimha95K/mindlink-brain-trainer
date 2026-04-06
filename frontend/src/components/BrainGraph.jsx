import React, { useEffect, useState } from "react"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
} from "chart.js"

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend)

export default function BrainGraph({ focus, stress, relaxation }) {
  const [dataPoints, setDataPoints] = useState([])

  useEffect(() => {
    setDataPoints((prev) => {
      const newData = [...prev, { focus, stress, relaxation }]
      return newData.slice(-10) // keep last 10 points
    })
  }, [focus, stress, relaxation])

  const data = {
    labels: dataPoints.map((_, i) => i),
    datasets: [
      {
        label: "Focus",
        data: dataPoints.map((d) => d.focus),
        borderColor: "#00ffc8",
      },
      {
        label: "Stress",
        data: dataPoints.map((d) => d.stress),
        borderColor: "#ff4d4d",
      },
      {
        label: "Relaxation",
        data: dataPoints.map((d) => d.relaxation),
        borderColor: "#4da6ff",
      },
    ],
  }

  return (
    <div
      style={{
        width: "80%",
        maxWidth: 700,
        margin: "40px auto",
        background: "#111",
        padding: 20,
        borderRadius: 10,
      }}
    >
      <h2 style={{ color: "#00ffc8", fontSize: 28 }}>
        📊 LIVE BRAIN ACTIVITY
      </h2>
      <Line data={data} />
    </div>
  )
}
