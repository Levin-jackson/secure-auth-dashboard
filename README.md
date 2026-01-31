# 🔐 SecureAuth Dashboard

A modern, professional cybersecurity authentication dashboard built with React. This project demonstrates real-world security concepts including password strength analysis, brute force protection, and security event monitoring with a stunning dark-themed UI.

![SecureAuth Dashboard](./screenshots/dashboard-preview.png)

## 🌟 Features

### 🔒 Authentication Security
- **Login System**: Simulated authentication with hardcoded demo credentials
- **Account Lockout**: Automatic account lock after 5 consecutive failed login attempts
- **Lockout Duration**: 15-minute temporary lockout period for security
- **Attempt Tracking**: All login attempts logged with timestamps and status

### 💪 Password Strength Analyzer
- **Real-time Analysis**: Live password strength checking as you type
- **Multi-criteria Validation**: Checks for length, uppercase, lowercase, numbers, and special characters
- **Visual Feedback**: Animated progress bar with color-coded strength levels (Weak/Medium/Strong)
- **Score Display**: 0-100 security score based on password complexity
- **Requirements Checklist**: Clear visual indicators for each security requirement

### 📊 Security Dashboard
- **Real-time Metrics**: Total, successful, and failed login attempt statistics
- **Data Visualization**: Interactive charts showing success rates and timeline
- **Suspicious Activity Detection**: Automated alerts for unusual login patterns
- **Activity Log**: Detailed chronological log of all authentication events
- **SOC-Style Interface**: Professional Security Operations Center layout

### 🎨 Modern UI/UX
- **Dark Cyber Theme**: Sleek cybersecurity-inspired design with neon accents
- **Responsive Design**: Fully responsive layout for all device sizes
- **Smooth Animations**: Subtle animations and transitions for enhanced UX
- **Custom Typography**: Orbitron and JetBrains Mono fonts for professional look
- **Visual Effects**: Glowing elements, scan lines, and atmospheric backgrounds

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom cyber theme
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Storage**: LocalStorage for simulated database
- **Build Tool**: Vite for fast development and optimized builds

## 📁 Project Structure

```
secure-auth-dashboard/
├── src/
│   ├── components/
│   │   ├── LoginForm.jsx          # Authentication form with validation
│   │   ├── PasswordStrength.jsx   # Real-time password analyzer
│   │   ├── SecurityAlerts.jsx     # Threat detection alerts
│   │   ├── AttemptsChart.jsx      # Data visualization charts
│   │   └── Navbar.jsx             # Navigation header
│   ├── pages/
│   │   ├── Login.jsx              # Login page container
│   │   └── Dashboard.jsx          # Main dashboard page
│   ├── utils/
│   │   ├── authLogic.js           # Authentication business logic
│   │   └── securityUtils.js       # Security helper functions
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles and theme
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm installed on your machine

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/secure-auth-dashboard.git
   cd secure-auth-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Demo Credentials

Use these credentials to test the application:

- **Email**: `demo@secureauth.com`
- **Password**: `SecurePass123!`

### Testing Security Features

1. **Password Strength**: Try different passwords to see real-time strength analysis
2. **Account Lockout**: Enter wrong credentials 5 times to trigger automatic lockout
3. **Suspicious Activity**: Make multiple rapid login attempts to see security alerts
4. **Activity Log**: Check the dashboard for detailed login history

## 🔐 Security Concepts Demonstrated

### 1. **Brute Force Protection**
- Limits consecutive failed login attempts to 5
- Implements temporary account lockout (15 minutes)
- Provides clear feedback on remaining attempts

### 2. **Password Complexity Requirements**
- Minimum 8 characters length
- Mix of uppercase and lowercase letters
- Inclusion of numbers and special characters
- Real-time validation and scoring

### 3. **Security Event Logging**
- Records all authentication attempts with timestamps
- Tracks success/failure status
- Stores email addresses and failure reasons
- Maintains chronological activity log

### 4. **Threat Detection**
- Identifies patterns of suspicious activity
- Detects rapid successive login attempts
- Monitors for unusual authentication patterns
- Provides real-time security alerts

### 5. **User Feedback**
- Clear error messages without revealing system details
- Countdown for remaining attempts before lockout
- Visual indicators for password strength
- Professional security notifications

## 📸 Screenshots

### Login Page
![Login Page](./screenshots/login-page.png)
*Cybersecurity-themed login interface with password strength meter*

### Security Dashboard
![Dashboard](./screenshots/dashboard-main.png)
*Comprehensive security dashboard with real-time analytics*

### Activity Charts
![Charts](./screenshots/charts.png)
*Interactive data visualization of login attempts*

### Security Alerts
![Alerts](./screenshots/alerts.png)
*Automated threat detection and alerting system*

## 🎯 Use Cases

This project is perfect for:

- 📚 **Learning**: Understanding authentication security concepts
- 💼 **Portfolio**: Showcasing frontend and security skills
- 🎓 **Education**: Teaching cybersecurity fundamentals
- 🏢 **Demonstrations**: Presenting security features to stakeholders
- 🔬 **Prototyping**: Testing security UI/UX patterns

## 🚀 Future Improvements

- [ ] **Multi-factor Authentication**: Add 2FA/MFA simulation
- [ ] **Session Management**: Implement token-based sessions
- [ ] **IP Tracking**: Log and display IP addresses for each attempt
- [ ] **Geolocation**: Show login locations on a map
- [ ] **Email Notifications**: Simulate security alert emails
- [ ] **Password History**: Prevent reuse of recent passwords
- [ ] **CAPTCHA Integration**: Add bot protection simulation
- [ ] **Export Reports**: Download security logs as CSV/PDF
- [ ] **Dark/Light Theme**: Toggle between themes
- [ ] **Advanced Analytics**: More sophisticated threat detection algorithms
- [ ] **Password Recovery**: Simulate forgot password flow
- [ ] **Account Settings**: User profile and security preferences

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Portfolio: [yourwebsite.com](https://yourwebsite.com)

## 🙏 Acknowledgments

- Design inspiration from modern SOC dashboards
- Icons by [Lucide](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)

## ⚠️ Disclaimer

This is a **demonstration project** for educational purposes. In a production environment:
- Never store passwords in plain text or hardcode credentials
- Always use HTTPS for authentication
- Implement proper backend authentication with database
- Use secure session management (JWT, OAuth)
- Apply rate limiting at the server level
- Log security events to a secure logging service
- Follow OWASP security best practices

---

**Made with ❤️ and ☕ for the cybersecurity community**

If you found this project helpful, please give it a ⭐️!
#   s e c u r e - a u t h - d a s h b o a r d  
 #   s e c u r e - a u t h - d a s h b o a r d  
 #   s e c u r e - a u t h - d a s h b o a r d  
 #   s e c u r e - a u t h - d a s h b o a r d  
 #   s e c u r e - a u t h - d a s h b o a r d  
 