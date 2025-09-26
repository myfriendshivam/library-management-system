# 📚 Library Management System

 A full-featured **Library Management System** built with **NodeJS**, **ExpressJS**, **MongoDB**, **EJS**, and **Bootstrap**. This system allows managing books, users, borrowing, and returning books in an intuitive web interface.

---
## 🚀 Features

- ✅ User Management: Add, view, and manage library users.
- ✅ Book Management: Add, view, and manage books.
- ✅ Borrow & Return: Users can borrow available books and return them.
- ✅ Real-time Data: Uses MongoDB to store and retrieve data.
- ✅ Responsive UI: Built with Bootstrap for clean and responsive interfaces.

---
## 🎨 Screenshots
### Home Page
<img width="1366" height="850" alt="screencapture-localhost-3000-2025-09-26-00_00_24" src="https://github.com/user-attachments/assets/7ac9a96b-6942-4e39-a516-7241114192e1" />

---
## 🛠 Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** EJS templating, Bootstrap 5
- **Database:** MongoDB, Mongoose ORM
- **Utilities:** Body-parser, Method-override
  
---
## 📂 Folder Structure

```bash
library-management-system/
│
├── models/           # Mongoose schemas for Users and Books
├── routes/           # Express route handlers
│   ├── bookRoutes.js
│   ├── userRoutes.js
│   └── content.js
├── views/            # EJS templates
│   ├── books/
│   ├── users/
│   ├── partials/
│   └── index.ejs
├── public/           # Static assets (CSS, JS, images)
├── package.json
└── index.js          # Entry point

```

---
## ⚡ Installation

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/library-management-system.git
cd library-management-system
```
### 2. Install dependencies
```bash
npm install
```
### 3. Set up MongoDB
- Create a MongoDB Atlas cluster or use a local MongoDB instance.
- Update the connection string in index.js:
```js
mongoose.connect("YOUR_MONGODB_CONNECTION_STRING")
```
### 4. Start the server
```bash
npm start
```
### 5. Access the app
Open your browser at:
```arduino 
http://localhost:3000
```

---
## 👤 Authors

- [@Shivam Kant](https://www.github.com/myfriendshivam)

---
## 📝 License

This project is licensed under the **MIT License**.
