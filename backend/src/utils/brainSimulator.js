let focus = 30
let stress = 20
let relaxation = 40

let lastKeyPress = Date.now()

function updateBrainState(input) {
  const now = Date.now()

  // Focus increases when holding key
  if (input === "FOCUS") {
    focus = Math.min(100, focus + 5)
    stress = Math.max(0, stress - 2)
    lastKeyPress = now
  }

  // Stress increases with rapid inputs
  if (input === "SPAM") {
    stress = Math.min(100, stress + 5)
    focus = Math.max(0, focus - 2)
    lastKeyPress = now
  }

  if (input === "RELAX") {
    relaxation = Math.min(100, relaxation + 4)
    stress = Math.max(0, stress - 3)
  }

  if (input === "IDLE") {
    if (now - lastKeyPress > 2000) {
      relaxation = Math.min(100, relaxation + 3)
      stress = Math.max(0, stress - 2)
    }
  }

  return { focus, stress, relaxation }
}

module.exports = { updateBrainState }
