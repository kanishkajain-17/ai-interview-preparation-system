# 🚀 AI-Powered Interview Preparation & Resume Optimization System

An AI-powered full-stack web application that helps job seekers prepare for interviews by analyzing their profile against a job description. The platform generates personalized interview questions, match scores, skill-gap analysis, preparation roadmaps, and ATS-friendly resumes using Google Gemini AI.

---

## ✨ Features

- 🔐 Secure user authentication using JWT.
- 📝 Generate personalized interview reports from **self-description and job description**.
- 🎯 AI-powered job match score analysis.
- 💻 Generate technical interview questions with model answers.
- 🤝 Generate behavioral interview questions with sample responses.
- 📊 Identify skill gaps with severity levels.
- 🗓️ Create a personalized interview preparation roadmap.
- 📑 Generate ATS-friendly resumes tailored to specific job descriptions.
- 📥 Download resumes as PDF.
- 📝 Store and view previous interview reports.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- SCSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer

### AI & PDF Generation
- Google Gemini API
- Puppeteer
- PDF-Parse
- Zod

### Tools
- Git
- GitHub
- VS Code

---

## 📂 Project Structure

```
AI-Interview-Preparation-System
│
├── Backend
│   ├── src
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middlewares
│   └── services
│
├── Frontend
│   ├── src
│   ├── features
│   ├── pages
│   ├── hooks
│   └── styles
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/kanishkajain-17/ai-interview-preparation-system.git
```

### Backend

```bash
cd Backend
npm install
npm start
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the Backend directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key
```

---

## 📸 Screenshots

> Add screenshots here after uploading them.

- Login Page
- Registration Page
- Home Page
- Interview Report
- Technical Questions
- Behavioral Questions
- Skill Gap Analysis
- Resume PDF

---

## 🚀 Future Improvements

- Resume upload using PDF parsing.
- LinkedIn/GitHub/LeetCode profile integration.
- AI-powered mock interview.
- Voice-based interview simulation.
- Company-specific interview preparation.
- Resume ATS score visualization.

---

## 📚 Key Functionalities

- User Registration & Login
- Protected Routes
- AI Interview Report Generation
- Job Match Analysis
- Skill Gap Detection
- Resume Optimization
- Resume PDF Generation
- Interview History

---

## 👨‍💻 Author

**Kanishka Jain**

- LinkedIn: https://www.linkedin.com/in/kanishka-jain-369747353/
- GitHub: https://github.com/kanishkajain-17
- LeetCode: https://leetcode.com/u/ediRd9nWib/

---

## ⭐ If you found this project useful, consider giving it a star!
