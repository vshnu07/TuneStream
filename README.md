# 🎵 TuneStream

A backend REST API for a music streaming platform, built with **Node.js**, **Express**, and **MongoDB**.

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Author](#author)

---

## About

TuneStream is a scalable backend for a music streaming application. It provides secure user authentication, media upload capabilities, and RESTful APIs to manage music content and user data.

---

## ✨ Features

- 🔐 **User Authentication** — Secure signup, login, and token-based auth using JWT
- 🎶 **Music Management** — REST APIs to manage songs, albums, and playlists
- 📁 **Media Upload Support** — Upload and manage audio/image files
- 🗄️ **MongoDB Integration** — Persistent data storage with Mongoose ODM

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | Database |
| Mongoose | ODM for MongoDB |
| JWT | Authentication |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/vshnu07/TuneStream.git
cd TuneStream
```

2. **Install dependencies**

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory and add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### Running the Server

**Development mode:**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

The server will start on `http://localhost:5000` (or the port defined in your `.env`).

---

## 📡 API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive a JWT |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get current user profile |
| PUT | `/api/users/profile` | Update user profile |

### Music

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/songs` | Get all songs |
| POST | `/api/songs` | Upload a new song |
| GET | `/api/songs/:id` | Get a song by ID |
| DELETE | `/api/songs/:id` | Delete a song |

> ⚠️ Protected routes require an `Authorization: Bearer <token>` header.

---

## 📁 Project Structure

```
TuneStream/
├── src/
│   ├── controllers/    # Route handler logic
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express route definitions
│   └── middleware/     # Auth and other middleware
├── server.js           # Entry point
├── package.json
└── .gitignore
```

---

## 👤 Author

**Vishnu Golla**

- GitHub: [@vshnu07](https://github.com/vshnu07)

---

## 📄 License

This project is open source. Feel free to fork and contribute!
