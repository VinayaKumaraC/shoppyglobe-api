# 🛒 ShoppyGlobe API

A backend RESTful API for an e-commerce platform built using **Node.js, Express.js, and MongoDB**.
This project includes user authentication, product management, and cart functionality.

---

## 🚀 Features

* 🔐 User Authentication (JWT)
* 📦 Product APIs (Get all products, Get by ID)
* 🛒 Cart APIs (Add, Update, Delete)
* 🗄️ MongoDB Database Integration
* 🧪 API Testing using Thunder Client

---

## 🛠️ Technologies Used

* Node.js
* Express.js
* MongoDB
* JWT (JSON Web Token)
* Thunder Client

---

## 📁 Project Structure

```
shoppyglobe-api/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
├── docs/
│   └── ShoppyGlobe_API_Project.docx 
├── server.js
├── package.json
├── .env.example
├── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```
git clone https://github.com/VinayaKumaraC/shoppyglobe-api.git
cd shoppyglobe-api
```

---

### 2️⃣ Install Dependencies

```
npm install
```

---

### 3️⃣ Create Environment File

Create a `.env` file and copy from `.env.example`

> Note: Create a `.env` file using `.env.example` before running the project.

```
PORT=9090
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run the Server

```
npm start
```

Server will run on:

```
http://localhost:9090
```

---

## 🔑 API Endpoints

### 🔐 Authentication

* POST /api/auth/register
* POST /api/auth/login

---

### 📦 Products

* GET /api/products
* GET /api/products/:id

---

### 🛒 Cart (Protected)

> Requires Authorization Header

```
Authorization: Bearer <token>
```

* POST /api/cart
* PUT /api/cart/:id
* DELETE /api/cart/:id

---

## 🧪 API Testing

All APIs are tested using **Thunder Client** inside VS Code.

---

## 📄 Documentation

Project documentation is available inside:

```
docs/ShoppyGlobe_API_Project.docx
```

---

## ✅ Conclusion

This project successfully implements a complete backend API with authentication, database integration, and CRUD operations.
All APIs are tested and working correctly.

---

## 👨‍💻 Author

Vinaya Kumara C
