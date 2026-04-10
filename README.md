# FeedbackSpace — MERN Feedback App

A simple, no-login feedback collection app built with the MERN stack. Users can submit feedback and view all feedback in one place.

---

## 📁 Project Structure

```
feedback-app/
├── backend/     # Node.js + Express + MongoDB API
└── frontend/    # React + Vite + Tailwind CSS
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (or update `MONGO_URI` to use MongoDB Atlas)

### 1. Start the Backend

```bash
cd backend
npm install
cp .env.example .env   # edit if needed
npm run dev
```

API runs at: `http://localhost:5000`

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at: `http://localhost:5173`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/feedback` | Get all feedback (supports `?category=&rating=&page=&limit=`) |
| POST | `/api/v1/feedback` | Submit new feedback |
| GET | `/api/v1/feedback/stats` | Get aggregated stats |

### POST `/api/v1/feedback` — Request Body

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",   // optional
  "message": "Great product!",
  "rating": 5,
  "category": "praise"           // general | bug | feature | praise | other
}
```

---

## 🌐 Using MongoDB Atlas (Cloud)

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Get your connection string
3. Update `MONGO_URI` in `backend/.env`:
   ```
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/feedbackdb
   ```

---

## ✨ Features

- Submit feedback with name, optional email, message, star rating, and category
- View all feedback in a real-time feed
- Filter by category and rating
- Stats dashboard (total responses, avg rating, praise & bug counts)
- Dark theme with Tailwind CSS
- Rate limiting, CORS, Helmet security headers
- Fully separated frontend & backend repos
