# 🚀 Q-Manager — Virtual Interview Queue Management System

Q-Manager is a full-stack **MERN** application designed to streamline virtual interview queue management. It enables recruiters or hiring managers to organize interview sessions by allowing candidates to join a queue, assigning interview slots in order, sharing meeting links, and monitoring queue performance through an analytics dashboard.

Developed as a college project, this application demonstrates a complete MERN stack implementation with secure JWT authentication, RESTful APIs, and an interactive React frontend.

---

# 📌 Features

## 🔐 Authentication
- Secure Manager Registration & Login
- JWT-based Authentication
- Protected API Routes
- Persistent Login using Local Storage

## 📋 Queue Management
- Create multiple interview queues
- Independent token numbering for each queue
- View all active queues
- Delete queues when no longer required

## 👥 Candidate Management
- Add candidates to any queue
- Automatically generate sequential token numbers
- Display candidates in waiting order
- Reorder candidates within the waiting list
- Move the next candidate into the interview stage
- Generate and assign meeting links
- Mark interviews as **Completed**
- Cancel candidate tokens

## 📊 Analytics Dashboard

Each queue provides detailed insights including:

- Total Candidates
- Waiting Candidates
- Completed Interviews
- Cancelled Interviews
- Average Waiting Time
- Average Interview Duration

### Visual Analytics
- 📈 Daily Candidate Trend (Last 7 Days)
- 🥧 Status Distribution (Pie Chart)
- 📊 Avg Wait Time vs Avg Interview Duration
- 📉 Today's Interview Duration per Candidate

---

# 🛠️ Tech Stack

## Backend

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript Runtime |
| Express.js | REST API Framework |
| MongoDB | NoSQL Database |
| Mongoose | MongoDB Object Modeling |
| JSON Web Token (JWT) | Authentication |
| bcryptjs | Password Hashing |
| dotenv | Environment Variable Management |
| CORS | Cross-Origin Resource Sharing |

## Frontend

| Technology | Purpose |
|------------|---------|
| React (Vite) | User Interface |
| React Router DOM | Client-side Routing |
| Axios | HTTP Requests |
| Recharts | Data Visualization & Charts |
| CSS | Styling |

## Development Tools

| Tool | Purpose |
|------|---------|
| Git | Version Control |
| GitHub | Source Code Hosting |
| VS Code | Development Environment |
| Postman | API Testing |

---

# 📂 Project Structure

```text
queue-app/
│
├── backend/
│   ├── src/
│   │   ├── DB/
│   │   │   └── db.js
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   │
│   │   ├── models/
│   │   │   ├── Queue.js
│   │   │   ├── Token.js
│   │   │   └── User.js
│   │   │
│   │   ├── routes/
│   │   │   ├── analytics.js
│   │   │   ├── auth.js
│   │   │   ├── queues.js
│   │   │   └── tokens.js
│   │   │
│   │   └── app.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   │
    │   ├── components/
    │   │   └── Navbar.jsx
    │   │
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   │
    │   ├── pages/
    │   │   ├── Analytics.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Login.jsx
    │   │   ├── QueueDetail.jsx
    │   │   └── Register.jsx
    │   │
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── package.json
    └── vite.config.js
```
