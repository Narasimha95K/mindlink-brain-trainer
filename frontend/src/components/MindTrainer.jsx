import React, { useEffect, useState } from "react"

export default function MindTrainer({ onPhaseChange }) {
  const [phase, setPhase] = useState("INHALE")
  const [size, setSize] = useState(100)

  useEffect(() => {
    if (onPhaseChange) {
      onPhaseChange(phase)
    }
  }, [phase, onPhaseChange])

  useEffect(() => {
    let interval

    if (phase === "INHALE") {
      interval = setInterval(() => {
        setSize((s) => Math.min(180, s + 5))
      }, 200)

      setTimeout(() => setPhase("HOLD"), 3000)
    }

    if (phase === "HOLD") {
      setTimeout(() => setPhase("EXHALE"), 2000)
    }

    if (phase === "EXHALE") {
      interval = setInterval(() => {
        setSize((s) => Math.max(100, s - 5))
      }, 200)

      setTimeout(() => setPhase("INHALE"), 3000)
    }

    return () => clearInterval(interval)
  }, [phase])

  return (
    <div style={{ textAlign: "center", marginTop: 60 }}>
      <h2 style={{ color: "#00ffc8" }}>🧘 Mind Training Mode</h2>

      <div
        style={{
          width: size,
          height: size,
          margin: "40px auto",
          borderRadius: "50%",
          background: "#00ffc8",
          transition: "all 0.2s linear",
          boxShadow: "0 0 30px #00ffc8",
        }}
      />

      <h3>{phase}</h3>
    </div>
  )
}
