import React from "react"
import { motion } from "framer-motion"

export default function CalmStorm({ stress }) {
  const isCalm = stress < 30

  return (
    <div style={{ marginTop: 60, textAlign: "center" }}>
      <h2>🌩️ Calm the Storm</h2>

      <div
        style={{
          width: 250,
          height: 150,
          margin: "20px auto",
          borderRadius: 10,
          overflow: "hidden",
          background: "#111",
          position: "relative",
        }}
      >
        {/* Sky */}
        <motion.div
          animate={{
            backgroundColor: isCalm ? "#4da6ff" : "#222",
          }}
          transition={{ duration: 1 }}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
          }}
        />

        {/* Lightning */}
        {!isCalm && (
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            style={{
              position: "absolute",
              top: 20,
              left: "50%",
              width: 5,
              height: 60,
              background: "yellow",
            }}
          />
        )}

        {/* Sun */}
        {isCalm && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "yellow",
            }}
          />
        )}
      </div>

      <p>Status: {isCalm ? "☀️ CALM" : "🌩️ STORM"}</p>
      <p>Stress: {stress}</p>
    </div>
  )
}
