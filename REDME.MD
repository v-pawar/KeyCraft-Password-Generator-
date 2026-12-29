# 🔐 KeyCraft - Password Generator

KeyCraft is a secure and customizable password generator built using HTML, CSS, and JavaScript. It helps users create strong and random passwords with different character combinations.

## 🚀 Features

- Generate secure random passwords.
- Customize password length from 1 to 30 characters.
- Include uppercase letters (A-Z).
- Include lowercase letters (a-z).
- Include numbers (0-9).
- Include special symbols.
- Exclude similar characters.
- Exclude ambiguous characters.
- Copy generated passwords to clipboard.
- Password strength indicator.
- Dark mode and light mode.
- Save theme preference using Local Storage.
- Responsive and user-friendly interface.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Web Crypto API
- Local Storage API
- Clipboard API

## 📂 Project Structure

```text
KeyCraft/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How to Run

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in your browser.
4. Select your preferred password settings.
5. Click the Generate Password button.
6. Copy your generated password.

## 🔒 Security

KeyCraft uses the Web Crypto API (`crypto.getRandomValues()`) to generate cryptographically strong random values instead of using `Math.random()`.

## 🎯 Project Purpose

The main purpose of this project is to create a simple, secure, and user-friendly password generator while practicing JavaScript concepts, DOM manipulation, event handling, and browser APIs.

## 👨‍💻 Developer

**Vivek Pawar**

## 📄 License

This project is open-source and available for learning and personal use.
