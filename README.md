# 🗂️ Task Management Website

A secure, full-stack task management web app with login/signup, JWT auth, MongoDB backend, and a clean React-Redux frontend UI.

---

## 🌐 Live Links

- 🌍 **Frontend**: [https://aryanstaskmanagement.netlify.app/](https://aryanstaskmanagement.netlify.app)
- ⚙️ **Backend**: [https://tasks-dbof.onrender.com](https://tasks-dbof.onrender.com)

---

## 📸 Screenshots

### 🔐 Login Page  
<img src="screenshots/login.png" width="400"/>

### 🧾 Sign Up Page  
<img src="screenshots/sign.png" width="400"/>

### 📋 Task Assignment UI  
<img src="screenshots/TA.png" width="600"/>

### ✏️ Edit Task Modal  
<img src="screenshots/ET.png" width="600"/>

### 🗑️ Deleted Task Modal  
<img src="screenshots/DT.png" width="600"/>

---

## 📁 Project Structure

```
Task-Management-Website/
├── backend/              # Express + MongoDB + JWT auth
├── frontend/             # React + Redux + Tailwind CSS
├── screenshots/          # UI screenshots for README
└── README.md             # Project documentation
```

---

## ✨ Features

### ✅ Frontend
- JWT login/signup flow
- Create, edit, and delete tasks
- Filter by status and priority
- Mark tasks complete with timestamp
- Responsive, clean UI (TailwindCSS)
- Redux for global state

### 🛠️ Backend
- Node.js + Express REST API
- MongoDB database with Mongoose
- Auth via JWT tokens
- Routes protected with middleware
- CRUD operations for tasks

---

## ⚙️ Getting Started (Local)

### 🔹 Clone the repository

```bash
git clone https://github.com/aryancoder21/Task-Management-Website.git
```

### 🔹 Install dependencies

```bash
cd frontend && npm install
cd ../backend && npm install
```

### 🔹 Configure `.env` in backend

```
MONGODB_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret
```

---

## 📌 Future Features

- [ ] Drag and drop tasks
- [ ] CSV export
- [ ] Profile pics
- [ ] Push notifications
- [ ] Dark mode switch

---

## 👨‍💻 Author

**Aryan Raj**  
GitHub: [@aryancoder21](https://github.com/aryancoder21)

---

