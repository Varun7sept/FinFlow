<p align="center">
  <img src="https://imgur.com/pBkIJiS.png" alt="FinFlow Banner" width="800"/>
</p>

<h1 align="center">💳 FinFlow — AI-Powered Payment Gateway Simulator</h1>

<p align="center">
  <b>A Full-Stack MERN Application with AI-based Fraud Detection and Real-Time Analytics</b><br/>
  <i>Built with ❤️ using React, Node.js, Express, MongoDB & Tailwind CSS</i>
</p>

<p align="center">
  <a href="https://react.dev"><img src="https://img.shields.io/badge/Frontend-React.js-blue?logo=react" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Backend-Node.js-green?logo=node.js" /></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/API-Express-lightgrey?logo=express" /></a>
  <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/Database-MongoDB-brightgreen?logo=mongodb" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/UI-TailwindCSS-blueviolet?logo=tailwindcss" /></a>
  <a href="#"><img src="https://img.shields.io/badge/AI-Fraud%20Detection-orange?logo=openai" /></a>
</p>

---

FinFlow is a **full-stack MERN** project inspired by Razorpay that simulates digital payment processing, fraud detection, and analytics dashboards — combining **FinTech + AI** innovation.

---

## 🚀 Features

### 👤 **User & Admin Access**
- Users can **sign up**, log in, and manage transactions securely.
- Admin can directly **log in (no signup)** to view global analytics and risks.

### 💰 **Simulated Payment System**
- Create fake but realistic payment transactions (UPI, credit/debit cards, etc.)
- Each transaction receives a **unique reference ID** (UUID).

### 🧠 **AI-Based Fraud Detection**
- Detects anomalies based on:
  - High transaction amounts
  - Suspicious frequency of payments
  - Risky payment methods
- Classifies each transaction as **Low, Medium, or High Risk** using rule-based AI logic (ready for future ML model integration).

### 📊 **Real-Time Analytics Dashboard**
- Interactive graphs (Pie + Bar using Chart.js)
- View success rates, revenue, and transaction breakdowns
- Filter transactions by **status**, **risk level**, or **date**

### 🔐 **Security**
- JWT Authentication (Bearer tokens)
- Passwords hashed with Bcrypt
- Role-based route protection (User vs Admin)
- CORS-enabled API layer

### ☁️ **Deployment-Ready**
- Backend: Node.js + Express hosted on **Render**
- Frontend: React + Tailwind CSS hosted on **Vercel**
- Database: **MongoDB Atlas (Cloud)**

---

## 🧩 **Tech Stack**

| Layer | Technology |
|-------|-------------|
| **Frontend** | React.js, Vite, Tailwind CSS, Chart.js |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **AI/Fraud Detection** | Heuristic + (Extensible to Isolation Forest ML) |
| **Authentication** | JWT, bcryptjs |
| **Cloud/Hosting** | Render (API) + Vercel (UI) |

---

## ⚙️ **Project Structure**

FinFlow/
│
├── backend/
│ ├── server.js
│ ├── config/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ └── middleware/
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── services/
│ │ └── pages/
│ └── vite.config.js
│
├── .gitignore
├── package.json
└── README.md

yaml
Copy code

---

## 🧠 **AI Risk Detection Logic (Simplified)**

```js
if (amount > 50000) risk += 60;
if (riskyMethods.includes(paymentMethod)) risk += 20;
if (recentTxnWithin1Minute) risk += 30;

if (risk > 70) return "High";
else if (risk > 40) return "Medium";
else return "Low";
✅ Easily upgradable to ML-based anomaly detection using:

Isolation Forest

Autoencoders

XGBoost classifiers

🧭 API Endpoints Overview
Method	Endpoint	Description
POST	/api/users/register	Register a new user
POST	/api/users/login	Login (User/Admin)
POST	/api/payments/create	Create new transaction
GET	/api/payments/user	Fetch logged-in user's transactions
GET	/api/analytics/summary	Get transaction analytics summary
GET	/api/analytics/methods	Get method breakdown stats

🧰 Setup Instructions
🔹 1. Clone the Repository
bash
Copy code
git clone https://github.com/VarunBanda/FinFlow.git
cd FinFlow
🔹 2. Setup Backend
bash
Copy code
cd backend
npm install
Create a .env file:

bash
Copy code
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
Run the server:

bash
Copy code
npm run dev
🔹 3. Setup Frontend
bash
Copy code
cd ../frontend
npm install
npm run dev
Visit:
👉 http://localhost:5173

🌍 Deployment
Component	Platform
Backend	Render
Frontend	Vercel
Database	MongoDB Atlas

🧾 Future Enhancements
🔍 Machine Learning-based fraud detection (Isolation Forest)

📈 Transaction trend forecasting

🧮 Admin analytics dashboard

📦 CSV/PDF exports for reports

🧑‍💻 Multi-user account management

👨‍💻 Author
Varun Banda
B.E. Artificial Intelligence and Machine Learning
RV College of Engineering
📫 LinkedIn | GitHub

⭐ If you like this project, don’t forget to give it a star on GitHub! ⭐

