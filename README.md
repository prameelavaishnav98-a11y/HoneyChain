# 🐝 HoneyChain

> **Blockchain-Based Honey Traceability & Smart Beekeeping Management System**  
> *A Practical Prototype for Smart India Hackathon (SIH)*

---

## 📌 Overview

HoneyChain is an end-to-end honey traceability and smart beekeeping management solution. It connects beekeepers, honey processors, testing laboratories, distributors, and consumers through a transparent digital workflow.

This repository contains the **Foundation Scaffold**, establishing an independent React (Vite) frontend and FastAPI backend with a MySQL database connection blueprint.

---

## 🛠️ Technology Stack

| Component | Technology | Status |
| :--- | :--- | :--- |
| **Frontend** | React 18 + Vite | ✅ Active Foundation |
| **Backend** | Python FastAPI | ✅ Active Foundation |
| **Database** | MySQL + SQLAlchemy | ✅ Configured |
| **Authentication** | JWT + bcrypt | ✅ Configured |
| **Blockchain** | Solidity + Hardhat | ⏳ Planned Integration |
| **AI/ML Engine** | Python Analytics | ⏳ Planned Integration |
| **IoT Hardware** | ESP32 + MQTT | ⏳ Planned Integration |

---

## 📁 Project Structure

```text
honeychain/
├── .gitignore               # Root git ignore file
├── README.md                # Project documentation & setup guide
│
├── backend/                 # FastAPI Python Backend
│   ├── .env                 # Active local environment variables
│   ├── .env.example         # Template for environment variables
│   ├── requirements.txt     # Python dependency manifest
│   └── app/
│       ├── __init__.py
│       ├── main.py          # FastAPI app entry point & CORS configuration
│       ├── core/
│       │   ├── config.py    # Environment settings manager
│       │   └── database.py  # MySQL SQLAlchemy engine & health check
│       └── api/
│           └── health.py    # Health check router (/api/v1/health)
│
└── frontend/                # React.js + Vite Frontend
    ├── .env                 # Active frontend environment variables
    ├── .env.example         # Template for frontend environment
    ├── package.json         # Node dependencies & scripts
    ├── vite.config.js       # Vite dev server configuration
    ├── index.html           # HTML5 entry document & metadata
    └── src/
        ├── main.jsx         # React DOM root renderer
        ├── App.jsx          # Root component & health API integration
        ├── index.css        # Honey & slate design system & glassmorphism
        └── components/
            ├── Navbar.jsx   # Top navigation bar & real-time status pill
            ├── Hero.jsx     # Hero banner with branding & action CTA
            ├── HealthStatus.jsx # Real-time backend API diagnostic card
            ├── TechStackSection.jsx # Architecture roadmap cards
            └── Footer.jsx   # Page footer
```

---

## ⚙️ Prerequisites

- **Python**: 3.7+ (Recommended: Python 3.8 - 3.11)
- **Node.js**: v16.0+ (Recommended: Node.js v18 LTS or v20)
- **MySQL Server**: 8.0+ (Optional for healthcheck, required for DB storage)

---

## 🚀 Getting Started

### 1️⃣ Setting Up the Backend (FastAPI)

1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   - **Windows (PowerShell)**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```
   - **Linux / macOS**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Configure Environment Variables:
   - Copy `.env.example` to `.env` if not already present:
     ```bash
     cp .env.example .env
     ```
   - Update `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `.env` to match your local MySQL installation.

5. Start the FastAPI development server:
   ```bash
   python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

6. Verify Backend API:
   - **Health Check Endpoint**: [http://127.0.0.1:8000/api/v1/health](http://127.0.0.1:8000/api/v1/health)
   - **OpenAPI Swagger Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

### 2️⃣ Setting Up the Frontend (React + Vite)

1. Open a separate terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   - Copy `.env.example` to `.env` if not already present:
     ```bash
     cp .env.example .env
     ```
   - Ensure `VITE_API_BASE_URL` points to `http://localhost:8000`.

4. Start the Vite development server:
   ```bash
   npm run dev
   ```

5. Access the Web Application:
   - Open your browser at [http://localhost:5173](http://localhost:5173).

---

## 🛢️ MySQL Database Setup (Optional for Foundation Step)

To connect a live MySQL database to HoneyChain:

1. Log into your MySQL console or MySQL Workbench:
   ```sql
   CREATE DATABASE honeychain_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. Update your `backend/.env` file with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_actual_password
   DB_NAME=honeychain_db
   ```

3. Restart the FastAPI server. The `/api/v1/health` endpoint will report `"connected": true` under database diagnostics.

---

## 🔗 Running Frontend & Backend Independently

Both frontend and backend are completely decoupled:
- **Frontend** can run standalone on port `5173` and gracefully handle backend offline states.
- **Backend** can run standalone on port `8000` exposing REST endpoints and interactive Swagger API documentation (`/docs`).

---

## 📜 License & SIH Project Info

Developed for **Smart India Hackathon (SIH)** - Honey Traceability & Smart Beekeeping Management System.
