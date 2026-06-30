# Lavish's Personal Portfolio Website

A premium, interactive personal portfolio website showcasing academic achievements, full-stack web development projects, and AI/ML capabilities.

## 🚀 Technology Stack

- **Frontend**: React.js, Vite, Vanilla CSS (Dark-first, HSL colors, Glassmorphism, CSS Custom Variables, Scroll-reveal animations).
- **Backend (Optional)**: Node.js, Express.js (REST API for contact form validation).
- **Database (Optional)**: SQLite (Zero-config local database to store contact messages).
- **Email Notifications**: Nodemailer (Sends email alerts when a user fills out the contact form).

---

## 📁 Project Structure

```text
FUTURE_FS_01/
├── package.json           # Root package (runs client and server concurrently)
├── README.md              # Documentation and guide
├── client/                # React + Vite frontend
│   ├── index.html         # Main page and SEO metadata
│   ├── package.json       # React dependencies
│   ├── vite.config.js     # Dev server proxy configuration
│   ├── public/
│   │   └── resume.pdf     # Mock downloadable resume
│   └── src/
│       ├── main.jsx       # React mount entrypoint
│       ├── index.css      # Core design tokens, theme styles, keyframe animations
│       ├── App.jsx        # App layout coordinator (Intersection Observer tracking)
│       └── components/
│           ├── Navbar.jsx # Glassmorphic top navigation & mobile menu
│           ├── Hero.jsx   # Hero section with typewriter effect
│           ├── About.jsx  # Interactive bio & dynamic skills highlighting
│           ├── Experience.jsx # Education timeline with collapsible cards
│           ├── Projects.jsx # Project grid filterable by Web Dev / AI-ML
│           ├── Contact.jsx # Contact form with input validation & API hook
│           └── Footer.jsx # Credits & scroll-to-top button
└── server/                # Node.js Express backend
    ├── package.json       # Express & database dependencies
    ├── server.js          # REST API endpoints & Nodemailer integration
    ├── db.js              # SQLite database setup (portfolio.db)
    ├── .env               # Active local environment variables
    └── .env.example       # Environment variables template
```

---

## 🛠️ Local Development Setup

Follow these steps to run the portfolio website on your local machine:

### 1. Install Dependencies
You can install all dependencies (for the root, frontend, and backend) with a single command from the root directory:
```bash
npm run install-all
```
*(Alternatively, run `npm install` in the root, `client/`, and `server/` folders individually.)*

### 2. Configure Environment Variables (Optional)
Open `server/.env` and enter your SMTP server credentials to enable real-time email notifications for contact submissions:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password      # Use a Gmail App Password if using Google SMTP
CONTACT_RECIPIENT=lavish.work2007@gmail.com
```

### 3. Run the Development Servers
Launch both the React development server (Vite) and the Express server concurrently:
```bash
npm run dev
```
- **Frontend** will run on: `http://localhost:5173`
- **Backend** will run on: `http://localhost:5000`

Vite is pre-configured to proxy all `/api` calls directly to the Express server, preventing any CORS complications.

---

## 📦 How to Deploy on GitHub

### 1. Initialize Git and Push to GitHub
Create a new repository on your GitHub account, then execute the following in your local terminal:
```bash
git init
git add .
git commit -m "feat: Initial commit for Lavish Portfolio"
git branch -M main
git remote add origin https://github.com/your-username/your-repo-name.git
git push -u origin main
```

### 2. Static Hosting Options (Frontend Only)
If you wish to host the frontend statically for free, you can deploy the `client/` build to **GitHub Pages**, **Vercel**, or **Netlify**:

#### Deploying the React client to Vercel/Netlify:
1. Connect your GitHub repository to [Vercel](https://vercel.com) or [Netlify](https://www.netlify.com).
2. Set the **Root Directory** configuration to `client`.
3. Set the **Build Command** to `npm run build`.
4. Set the **Output Directory** to `dist`.
5. Deploy!

*Note: Statically hosted frontends won't run the Node.js Express server. To make the contact form work on static hosts without a backend, you can replace the `fetch('/api/contact')` call in `client/src/components/Contact.jsx` with a client-side email service like **EmailJS** or **Formspree**.*
