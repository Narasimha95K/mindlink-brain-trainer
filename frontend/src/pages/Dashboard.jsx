import React, { useEffect, useState, useCallback } from 'react'
import io from 'socket.io-client'
import useStore from '../store/useStore'
import FocusDoor from "../components/FocusDoor.jsx"
import CalmStorm from "../components/CalmStorm"
import BrainGraph from "../components/BrainGraph"
import MindTrainer from "../components/MindTrainer"
import { playFocus, playStress, playCalm, resumeAudio } from "../utils/soundEngine"

const socket = io(
  import.meta.env.DEV ? "http://localhost:5000" : window.location.origin
)

export default function Dashboard() {
  const { focus, stress, relaxation, setSignals } = useStore()
  const [lastPlayed, setLastPlayed] = useState(0)
  const [score, setScore] = useState(0)
  const [calmTime, setCalmTime] = useState(0)
  const [coachMessage, setCoachMessage] = useState("")
  const [brainReady, setBrainReady] = useState(false)

  const handlePhase = useCallback((phase) => {
    if (phase === "INHALE") {
      socket.emit("brain-input", "FOCUS")
    }

    if (phase === "EXHALE") {
      socket.emit("brain-input", "RELAX")
    }

    if (phase === "HOLD") {
      socket.emit("brain-input", "IDLE")
    }
  }, [])

  useEffect(() => {
    socket.on("brain-data", (data) => {
      setSignals(data)
      setBrainReady(true)
    })

    const handleKeyDown = (e) => {
      if (e.key === " ") {
        socket.emit("input", "FOCUS")
      } else {
        socket.emit("input", "SPAM")
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const unlock = () => {
      resumeAudio()
    }

    window.addEventListener("click", unlock)

    return () => window.removeEventListener("click", unlock)
  }, [])

  useEffect(() => {
    const now = Date.now()

    if (now - lastPlayed < 500) return

    if (focus > 50) {
      playFocus(focus)
      setLastPlayed(now)
    } else if (stress > 40) {
      playStress()
      setLastPlayed(now)
    } else if (relaxation > 60) {
      playCalm()
      setLastPlayed(now)
    }
  }, [focus, stress, relaxation])

  useEffect(() => {
    let interval

    if (stress < 30) {
      interval = setInterval(() => {
        setCalmTime((t) => {
          const newTime = t + 1

          // reward more for longer calm streak
          setScore((s) => s + Math.min(5, Math.floor(newTime / 5) + 1))

          return newTime
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [stress])

  useEffect(() => {
    if (stress > 40) {
      setCalmTime(0)
    }
  }, [stress])

  useEffect(() => {
    if (stress > 60) {
      setScore((s) => Math.max(0, s - 5))
    }
  }, [stress])

  useEffect(() => {
    if (stress > 60) {
      setCoachMessage("🔥 High stress detected — slow your breathing")
    } else if (stress > 30) {
      setCoachMessage(`⚡ Stay focused — don't rush`)
    } else {
      setCoachMessage("🧘 Perfect calm — maintain it")
    }
  }, [stress])

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at center, #0a0a0a, #000)",
        color: "#fff",
        fontFamily: "sans-serif",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#00ffc8", marginBottom: 20 }}>
        🧠 MindLink Dashboard
      </h1>

      {!brainReady && (
        <p style={{ color: "#888" }}>Connecting to brain system...</p>
      )}

      <div style={{ marginBottom: 20 }}>
        <p>
          Focus: <span style={{ color: "#00ffc8" }}>{focus}</span>
        </p>
        <p>
          Stress: <span style={{ color: "#ff4d4d" }}>{stress}</span>
        </p>
        <p>
          Relaxation: <span style={{ color: "#4da6ff" }}>{relaxation}</span>
        </p>
      </div>

      <div style={{ marginTop: 20 }}>
        <div style={{ margin: "10px auto", width: 300 }}>
          <p>Focus</p>
          <div style={{ background: "#222", height: 10 }}>
            <div
              style={{
                width: `${focus}%`,
                height: "100%",
                background: "#00ffc8",
              }}
            />
          </div>
        </div>

        <div style={{ margin: "10px auto", width: 300 }}>
          <p>Stress</p>
          <div style={{ background: "#222", height: 10 }}>
            <div
              style={{
                width: `${stress}%`,
                height: "100%",
                background: "#ff4d4d",
              }}
            />
          </div>
        </div>

        <div style={{ margin: "10px auto", width: 300 }}>
          <p>Relaxation</p>
          <div style={{ background: "#222", height: 10 }}>
            <div
              style={{
                width: `${relaxation}%`,
                height: "100%",
                background: "#4da6ff",
              }}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 40,
          flexWrap: "wrap",
          marginTop: 40,
        }}
      >
        <FocusDoor focus={focus} />
        <CalmStorm stress={stress} />
      </div>

      <div style={{ marginTop: 60 }}>
        <h2 style={{ color: "#00ffc8" }}>🏆 Score: {score}</h2>
        <p>🧘 Calm Time: {calmTime}s</p>
        <h3 style={{ color: "#aaa" }}>
          {stress < 30 && "🧘 You're calm — keep going"}
          {stress >= 30 && stress < 60 && "⚡ Focus needed"}
          {stress >= 60 && "🔥 High stress — breathe slowly"}
        </h3>
        <div
          style={{
            marginTop: 20,
            padding: 12,
            background: "#111",
            borderRadius: 8,
            border: "1px solid #00ffc8",
            color: "#00ffc8",
          }}
        >
          🤖 {coachMessage}
        </div>
        <BrainGraph
          focus={focus}
          stress={stress}
          relaxation={relaxation}
        />
      </div>

      <MindTrainer onPhaseChange={handlePhase} />
    </div>
  )
}
