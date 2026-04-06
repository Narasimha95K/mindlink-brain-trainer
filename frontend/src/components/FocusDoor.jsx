import React from "react"
import { motion } from "framer-motion"

export default function FocusDoor({ focus = 0 }) {
  console.log("FocusDoor focus:", focus)
  const isOpen = focus > 70
  const glow = focus / 100

  return (
    <div style={{ marginTop: 24, textAlign: "center" }}>
      <h2 style={{ fontSize: "1.25rem", margin: "0 0 8px" }}>🧠 Focus Door Puzzle</h2>

      <div
        style={{
          margin: "12px auto",
          width: 160,
          height: 160,
          borderRadius: 10,
          background: "#111",
          boxShadow: `0 0 ${40 * glow}px rgba(0,255,200,${glow})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          animate={{
            scaleX: isOpen ? 0.2 : 1,
          }}
          transition={{ type: "spring", stiffness: 120 }}
          style={{
            width: 64,
            height: 120,
            background: isOpen ? "#00ffc8" : "#333",
            borderRadius: 5,
          }}
        />
      </div>

      <p>Status: {isOpen ? "🟢 OPEN" : "🔴 CLOSED"}</p>
      <p>Focus: {focus}</p>
    </div>
  )
}
