# AI-Powered Customer Complaint Management System

An AI-powered Customer Complaint Management System designed for the pharmaceutical manufacturing industry. This application enables users to upload customer complaints, automatically analyze them using AI, and manage the complete complaint lifecycle through an interactive dashboard.

---

## 🚀 Features

### 📄 Complaint Management
- Upload customer complaint details
- View all complaints
- Search complaints by Customer, Product, or Batch Number
- Filter complaints by Severity, Priority, and Status
- Update complaint status
- Delete complaints

### 🤖 AI-Powered Analysis
- Automatic complaint summarization
- Root cause analysis
- Department prediction
- AI-generated recommendations
- Confidence score generation
- Risk score calculation

### 📊 Dashboard & Analytics
- Total Complaints
- Open Complaints
- Resolved Complaints
- High Risk Complaints
- Severity Distribution Chart
- Complaint Type Chart
- Status Distribution Chart
- AI Insights Dashboard

### 📑 Reports
- Export PDF Report
- Export Excel Report

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- JavaScript
- Recharts
- CSS

## Backend
- FastAPI
- Python
- SQLAlchemy
- SQLite

## AI
- LangGraph
- Groq LLM

---

# 📂 Project Structure

```
AI-Powered-Customer-Complaint-Management-System
│
├── backend
│   ├── app
│   │   ├── models
│   │   ├── routes
│   │   ├── schemas
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── langgraph
│   ├── uploads
│   ├── requirements.txt
│   └── .env.example
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── utils
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/your-username/AI-Powered-Customer-Complaint-Management-System.git

cd AI-Powered-Customer-Complaint-Management-System
```

---

# Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs on

```
http://localhost:8000
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# Environment Variables

Create a `.env` file inside the **backend** folder.

Example:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> **Note:** Never commit your `.env` file to GitHub.

---

# LangGraph Workflow

```
Upload Complaint
        │
        ▼
Extract Complaint Information
        │
        ▼
Generate AI Summary
        │
        ▼
Root Cause Analysis
        │
        ▼
Department Prediction
        │
        ▼
Recommendation Generation
        │
        ▼
Risk Score Calculation
        │
        ▼
Save into Database
```

---

# API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /upload | Upload Complaint |
| GET | /complaints | Get All Complaints |
| GET | /complaints/{id} | Get Complaint |
| PUT | /complaints/{id}/status | Update Status |
| DELETE | /complaints/{id} | Delete Complaint |
| GET | /complaints/{id}/ai-summary | Get AI Summary |

---

# Dashboard

The dashboard provides:

- Complaint Statistics
- AI Insights
- Severity Analytics
- Complaint Type Analytics
- Status Analytics
- Export Reports

---

# AI Workflow

The application uses **LangGraph** to orchestrate the AI workflow.

Each uploaded complaint is processed through multiple AI nodes:

1. Complaint Extraction
2. AI Summary Generation
3. Root Cause Analysis
4. Department Assignment
5. Recommendation Generation
6. Risk Score Calculation

This modular workflow improves maintainability and scalability compared to a single LLM call.

---

# Design Decisions

- **React** for reusable UI components and responsive frontend.
- **FastAPI** for high-performance backend APIs.
- **SQLAlchemy** for ORM-based database operations.
- **SQLite** for lightweight local storage.
- **LangGraph** for modular AI workflow orchestration.
- **Groq LLM** for fast AI inference.
- **Recharts** for interactive dashboard visualizations.

---

# Future Improvements

- JWT Authentication
- User Roles (Admin/Manager)
- Email Notifications
- Cloud Database Support
- Real-Time Dashboard Updates
- Docker Deployment
- CI/CD Pipeline

---

# Demo

The project demonstrates:

- Complaint Upload
- AI Analysis
- Dashboard Analytics
- Search & Filtering
- Complaint Management
- PDF Export
- Excel Export
- LangGraph AI Workflow

---

# Author

**Alokesh Ghosh**

B.Tech CSE (AI & ML)

University of Engineering & Management, Jaipur

GitHub: https://github.com/AlokeshG

---

# License

This project was developed as a Full Stack Developer Internship Assessment for educational purposes.
