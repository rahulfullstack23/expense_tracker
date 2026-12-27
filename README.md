# 💰 Expense Tracker – React.js

## 📌 Project Overview

Expense Tracker is a responsive web application designed to help users manage and monitor their daily expenses efficiently. Built using React.js, Redux Toolkit, Context API and Firebase REST API, the application provides an interactive dashboard, user authentication, expense management and category-wise spending analytics.

## 🚀 Features

- User signup, login and logout
- Email verification and password reset
- User profile management
- Add, edit, view and delete expenses
- Dynamic total expense calculation
- Category-wise spending analytics
- Interactive expense dashboard
- Redux Toolkit for global state management
- Firebase Realtime Database integration
- Premium mode with dark/light themes
- CSV file download
- Responsive and user-friendly interface
- Protected routing

## 🛠️ Technologies Used

| Technology                 | Purpose                         |
| -------------------------- | ------------------------------- |
| React.js                   | Frontend development            |
| Vite                       | Development and build tool      |
| JavaScript                 | Application logic               |
| CSS Modules                | Responsive UI styling           |
| Redux Toolkit              | Global state management         |
| Context API                | Shared profile data             |
| React Router               | Navigation and protected routes |
| Axios                      | API requests                    |
| Firebase Authentication    | User authentication             |
| Firebase Realtime Database | Expense data storage            |
| Firebase REST API          | Backend communication           |

## ⚙️ Installation and Setup

Clone the repository or download the source code.

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## 🔥 Firebase Configuration

Create a `.env` file in the root directory and add your Firebase configuration.

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_DATABASE_URL=YOUR_DATABASE_URL
```

Enable Email/Password Authentication and configure Realtime Database security rules.

## 📂 Project Structure

```text
src/
├── Layout/
├── pages/
│   ├── Auth/
│   ├── Expenses/
│   ├── ContactDetails/
│   ├── SavedContact/
│   └── Welcome/
├── hook/
├── store/
├── firebaseConfig.js
├── App.jsx
├── index.jsx
└── index.css
```

## 🎯 Project Objective

The objective of this project is to simplify personal expense management while demonstrating practical knowledge of React components, hooks, Redux Toolkit, REST API integration, authentication, routing and responsive web development.
