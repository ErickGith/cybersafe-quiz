# CyberSafe | Cybersecurity Awareness Quiz

**Student:** Erick Lanchipa  
**Course:** ITN260-601 Web Technologies  
**Semester:** Fall 2026  

## Project Overview
CyberSafe is an interactive cybersecurity awareness quiz web application built with semantic HTML5, responsive CSS3, vanilla JavaScript (ES6+), local JSON data, and a public Web API.

## Key Features
- **Topic Filtering:** Play all 12 cybersecurity questions or filter by *Phishing & Scams*, *Passwords & 2FA*, or *Network & Device Safety*.
- **Instant Feedback:** Highlights correct and incorrect answers with clear security explanations after every question.
- **Live Security & Tech Quote API:** Fetches random quotes dynamically using `fetch()` and `async/await`.
- **JSON Leaderboard:** Saves and ranks the top 5 player scores in `localStorage` using JSON formatting.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens.

## Folder Structure
- `index.html` — Main semantic HTML structure
- `css/style.css` — Responsive styling and card layout
- `js/script.js` — Quiz logic, API fetch calls, and `localStorage` leaderboard
- `json/questions.json` — Local JSON dataset of cybersecurity questions

---

## Quiz Questions & Answer Key

### Phishing & Scams
1. **You receive an urgent email saying your bank account is locked and asking you to click a link to verify your password. What should you do?**  
   - **Answer:** Ignore the link and visit your bank's official website directly.
2. **Which website link is a suspicious lookalike trying to impersonate PayPal?**  
   - **Answer:** `https://paypa1-security-alert.com`
3. **Someone calls claiming to be IT Support and asks for your 6-digit login verification code. What is this?**  
   - **Answer:** A voice phishing (vishing) scam.
4. **You get a text message claiming a package delivery failed and asking you to pay a $2 redelivery fee via a link. What is this called?**  
   - **Answer:** Smishing (SMS phishing).

### Passwords & 2FA
5. **Which of these is the safest password habit?**  
   - **Answer:** Using a long, unique password for each account with a password manager.
6. **How does Multi-Factor Authentication (MFA / 2FA) protect your account?**  
   - **Answer:** It stops hackers even if they steal your password.
7. **Why is reusing the same password across multiple websites risky?**  
   - **Answer:** If one site is breached, hackers will try that password on your email and bank.
8. **Which password is the hardest for a hacker's computer to crack?**  
   - **Answer:** `PurpleTiger$JumpsOver42Clouds!`

### Network & Device Safety
9. **When using free public Wi-Fi at a cafe, what should you avoid unless using a VPN?**  
   - **Answer:** Logging into online banking or sensitive accounts.
10. **Why should you install software and browser updates quickly?**  
    - **Answer:** They fix security flaws that hackers use to install malware.
11. **What does the 'S' in HTTPS stand for?**  
    - **Answer:** Secure.
12. **You find an unlabeled USB flash drive in a parking lot. What is the safest thing to do?**  
    - **Answer:** Do not plug it in; turn it in to security or IT.
