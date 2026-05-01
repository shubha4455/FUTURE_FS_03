# IronPeak Fitness — Backend (Node.js + Express)

## 📁 Folder Structure
```
ironpeak-backend/
├── server.js              ← Main Express server
├── package.json
├── .env                   ← Environment variables
├── .gitignore
├── data/
│   └── submissions.json   ← Auto-created, stores form submissions
└── Contact-component.jsx  ← Updated frontend Contact() function
```

## 🚀 Setup & Run

### Step 1 — Install dependencies
```bash
cd ironpeak-backend
npm install
```

### Step 2 — Start the backend server
```bash
npm start
```
Server runs at: **http://localhost:5000**

### Step 3 — Start the frontend (separate terminal)
```bash
cd ironpeak   ← your React project folder
npm run dev
```
Frontend runs at: **http://localhost:5173**

---

## 🔌 API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/` | Health check |
| POST | `/api/contact` | Submit free trial form |
| GET | `/api/submissions` | View all submissions |

### POST /api/contact — Request Body
```json
{
  "name": "Rohit Sharma",
  "phone": "9876543210",
  "goal": "Weight Loss",
  "plan": "Peak"
}
```

### Success Response
```json
{
  "success": true,
  "message": "Thanks Rohit! We'll call you within 24 hours...",
  "data": {
    "id": 1700000000000,
    "name": "Rohit Sharma",
    "phone": "9876543210",
    "goal": "Weight Loss",
    "plan": "Peak",
    "submittedAt": "2026-05-01T10:30:00.000Z"
  }
}
```

---

## 📋 Frontend Changes Needed

1. Open `ironpeak/src/App.jsx`
2. Find the `Contact()` function
3. Replace it entirely with the code in `Contact-component.jsx`
4. Open `ironpeak/src/App.css`
5. Paste the code from `add-to-App.css` at the very bottom

---

## 📂 View Submissions
Open your browser and go to:
```
http://localhost:5000/api/submissions
```
You'll see all form submissions in JSON format.
