# 🚀 Quick Setup Guide - SecureAuth Dashboard

## Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

## Installation Steps

### 1️⃣ Install Dependencies
```bash
npm install
```

This will install:
- React 18
- Vite (build tool)
- Tailwind CSS
- Recharts (for charts)
- Lucide React (for icons)

### 2️⃣ Start Development Server
```bash
npm run dev
```

Your app will be running at: `http://localhost:5173`

### 3️⃣ Demo Credentials
```
Email: demo@secureauth.com
Password: SecurePass123!
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Features to Test

### 🔐 Authentication
1. Try logging in with correct credentials
2. Try wrong password 5 times to see account lockout
3. Wait for lockout to expire or use different email

### 💪 Password Strength
1. Type different passwords in the password field
2. Watch the strength meter update in real-time
3. See the checklist update as you meet requirements

### 📊 Dashboard
1. After logging in, check the statistics cards
2. View the charts showing login attempts
3. Check the activity log for detailed records
4. Look for suspicious activity alerts

### 🧹 Clearing Data
- Use "CLEAR HISTORY" button to reset all data
- This clears localStorage and starts fresh

## Troubleshooting

### Port Already in Use
If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Dependencies Issues
Delete node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
Clear Vite cache:
```bash
rm -rf node_modules/.vite
npm run dev
```

## File Structure Overview

```
src/
├── components/          # UI Components
│   ├── LoginForm.jsx   # Login interface
│   ├── PasswordStrength.jsx  # Password analyzer
│   ├── SecurityAlerts.jsx    # Alerts component
│   ├── AttemptsChart.jsx     # Charts
│   └── Navbar.jsx      # Navigation
├── pages/
│   ├── Login.jsx       # Login page
│   └── Dashboard.jsx   # Dashboard page
├── utils/
│   ├── authLogic.js    # Auth functions
│   └── securityUtils.js # Security helpers
├── App.jsx             # Main app
├── main.jsx            # Entry point
└── index.css           # Styles
```

## Next Steps

1. ✅ Explore the code to understand the structure
2. ✅ Try modifying colors in `tailwind.config.js`
3. ✅ Add new features from CONTRIBUTING.md
4. ✅ Take screenshots for README
5. ✅ Deploy to GitHub Pages or Vercel

## Deployment Options

### GitHub Pages
```bash
npm run build
# Push dist/ folder to gh-pages branch
```

### Vercel
```bash
# Connect your GitHub repo to Vercel
# Auto-deploys on every push
```

### Netlify
```bash
# Drag and drop dist/ folder
# Or connect GitHub repo
```

## Need Help?

- 📖 Read the full README.md
- 🔒 Check SECURITY.md for security notes
- 🤝 See CONTRIBUTING.md for contribution guidelines
- 💬 Open an issue on GitHub

---

Happy coding! 🎉
