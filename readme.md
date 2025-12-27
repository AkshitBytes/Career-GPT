# 🎓 CareerGPT – AI Career Guidance Chatbot

CareerGPT is a simple AI-powered career guidance chatbot built for students.  
It uses **Google Gemini AI** and runs locally using **Node.js**.

This README explains **everything step-by-step**, even if you have never run a Node project before.

---

## 📌 What This Project Does

- Lets students chat with an AI career guide
- Gives short, friendly, to-the-point career advice
- Uses a secure backend to connect to Google Gemini AI
- Runs completely on your local machine

---

## 🧰 Requirements (Install These First)

Before starting, make sure you have:

### 1️⃣ Node.js (REQUIRED)
Download and install Node.js from:
👉 https://nodejs.org

After installing, check:
```bash
node -v
npm -v
If versions appear, Node is installed correctly ✅

2️⃣ Git (REQUIRED)
Download Git from:
👉 https://git-scm.com

Check:

bash
Copy code
git --version
3️⃣ VS Code (Recommended)
👉 https://code.visualstudio.com

Also install this extension:

Live Server (for running frontend)

📂 Project Structure
pgsql
Copy code
career-gpt/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env        ← YOU will create this
│
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
🚀 Step-by-Step: How to Run This Project
Follow these steps in order.

STEP 1️⃣: Clone the Repository
Open terminal / command prompt and run:

bash
Copy code
git clone https://github.com/YOUR_USERNAME/career-gpt.git
cd career-gpt
STEP 2️⃣: Get a Google Gemini API Key
This project uses Google Gemini AI, which requires an API key.

🔑 How to get the API key
Go to 👉 https://aistudio.google.com

Sign in with your Google account

Click Get API key

Copy the API key (keep it private)

STEP 3️⃣: Setup the Backend
3.1 Go to backend folder
bash
Copy code
cd backend
3.2 Install dependencies
bash
Copy code
npm install
3.3 Create .env file (IMPORTANT)
Inside the backend/ folder, create a file named .env

Add this inside it:

env
Copy code
GEMINI_API_KEY=PASTE_YOUR_API_KEY_HERE
⚠️ Do NOT put quotes
⚠️ Do NOT commit this file to GitHub

STEP 4️⃣: Start the Backend Server
Run:

bash
Copy code
node server.js
If everything is correct, you will see:

text
Copy code
Backend running at http://localhost:5000
✅ Keep this terminal OPEN
❌ Do not close it

STEP 5️⃣: Run the Frontend
Open the project folder in VS Code

Go to frontend/index.html

Right-click → Open with Live Server

Your browser will open at:

arduino
Copy code
http://localhost:3000
STEP 6️⃣: Test the Chatbot
Type messages like:

“I am a 12th student, what careers can I explore?”

“I like coding and maths”

“What should I do after school?”

If you see AI replies → 🎉 IT WORKS

🧪 Common Issues & Fixes
❌ Backend says Cannot GET /
✅ This is NORMAL
The backend is an API, not a website.

❌ Send button does nothing
Make sure backend is running

Make sure frontend is opened using Live Server

Do NOT open HTML using file://

❌ Gemini model error
Make sure .env file exists

Make sure API key is valid

Restart backend after changing .env

🔐 Security Notes
.env file is ignored via .gitignore

Never upload your API key to GitHub

This project is meant for local use & learning