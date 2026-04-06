# 🧠 MindLink – Brain Training Simulator

An interactive neuro-tech inspired web application that simulates brain states like **Focus**, **Stress**, and **Relaxation** in real-time.

This project combines **games, breathing exercises, live graphs, and sound feedback** to create an engaging brain-training experience.

---

## 🚀 Features

* 📊 **Live Brain Activity Graph**

  * Tracks Focus, Stress, and Relaxation in real-time
* 🧩 **Focus Door Puzzle**

  * Improves concentration by maintaining focus levels
* 🌩️ **Calm the Storm Game**

  * Reduce stress through interactive gameplay
* 🧘 **Mind Trainer (Breathing Exercise)**

  * Guided inhale → hold → exhale animation
* 🔊 **Sound Feedback System**

  * Audio signals based on brain state changes
* ⚡ **Real-time Backend Communication**

  * Uses Socket.IO for live updates

---

## 🛠️ Tech Stack

| Layer    | Technology        |
| -------- | ----------------- |
| Frontend | React + Vite      |
| Backend  | Node.js + Express |
| Realtime | Socket.IO         |
| Charts   | Chart.js          |
| Audio    | Web Audio API     |

---

## 📁 Project Structure

mindlink-challenge/
├── backend/        # Node.js server
├── frontend/       # React app
├── README.md
└── .gitignore

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/mindlink-brain-trainer.git
cd mindlink-brain-trainer
```

---

### 2️⃣ Install Dependencies

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd ../frontend
npm install
```

---

### 3️⃣ Run the Application

#### Start Backend

```bash
cd backend
npm start
```

Server runs on:
👉 http://localhost:5000

---

#### Start Frontend (Development Mode)

```bash
cd frontend
npm run dev
```

Runs on:
👉 http://localhost:5173

---

### 4️⃣ Production Build

```bash
cd frontend
npm run build
```

Then run backend:

```bash
cd ../backend
npm start
```

Open:
👉 http://localhost:5000

---

## 🎮 How It Works

* **Focus increases** when user interacts (e.g., space key / actions)
* **Stress increases** with random or incorrect inputs
* **Relaxation increases** during idle or breathing phases
* Backend continuously updates brain state and sends data to frontend
* Graph updates in real-time

---

## 🧠 Brain State Logic

| State      | Behavior                      |
| ---------- | ----------------------------- |
| Focus      | Increases with active input   |
| Stress     | Increases with overload       |
| Relaxation | Increases during calm periods |

---

## 🔊 Audio System

* Focus → short beep
* Stress → noise burst
* Relax → soft tone

---

## 🌐 Future Improvements

* 🤖 AI-based difficulty adjustment
* 🧑‍💻 User authentication & progress tracking
* 📱 Mobile responsiveness
* ☁️ Cloud deployment (Render / Vercel)

---

## 👨‍💻 Author

**Narasimha**
CSE Student | AI & Full Stack Enthusiast

---

## ⭐ Support

If you like this project:

⭐ Star the repository
🍴 Fork it
📢 Share it

---

## 📌 Note

This project is built for learning, experimentation, and showcasing full-stack + real-time application skills.

---
