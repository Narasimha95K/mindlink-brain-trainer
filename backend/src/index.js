const path = require('path')
const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
const { updateBrainState } = require('./utils/brainSimulator')

const app = express()
app.use(cors())

const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: "*" }
})

io.on("connection", (socket) => {
  console.log("User connected")

  socket.on("input", (type) => {
    const data = updateBrainState(type)
    socket.emit("brain-data", data)
  })

  socket.on("brain-input", (type) => {
    const data = updateBrainState(type)
    socket.emit("brain-data", data)
  })
})

setInterval(() => {
  const data = updateBrainState("IDLE")
  io.emit("brain-data", data)
}, 1000)

const distPath = path.join(__dirname, "../../frontend/dist")
app.use(express.static(distPath))
app.get("*", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"))
})

server.listen(5000, () => console.log("Server running on 5000"))
