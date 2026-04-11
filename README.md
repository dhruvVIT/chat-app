# Real-Time Chat Application

A full-stack real-time chat application built using React, Node.js, Express, MongoDB, and Socket.IO.
This application supports user authentication, real-time messaging, and online/offline user tracking.

---

## Features

* User Authentication (Login / Signup with JWT)
* Real-time messaging using Socket.IO
* Online / Offline user status
* Chat history stored in MongoDB
* Instant message updates without refresh
* Secure authentication using cookies
* Clean and responsive UI using React

---

## Tech Stack

### Frontend

* React (useState, useEffect)
* JSX
* Fetch API
* Socket.IO Client

### Backend

* Node.js
* Express.js
* MongoDB with Mongoose
* Socket.IO
* JWT Authentication
* Cookie-parser
* CORS

---

## Project Structure

* chat-app/

  * backend/

    * controllers/
    * models/
    * routes/
    * middleware/
    * socket/
    * server.js
    * .env
  * frontend/

    * src/

      * components/

        * Login.jsx
        * Chat.jsx
      * App.jsx
      * main.jsx
    * package.json
  * README.md

---

## How It Works

### Authentication

* User logs in or signs up
* Backend generates JWT
* JWT is stored in cookies
* Protected routes verify the user using middleware

---

### Messaging Flow

1. User sends a message using REST API (`POST /api/messages/:id`)
2. Backend stores the message in MongoDB
3. Backend emits the message using Socket.IO
4. Receiver gets the message instantly using socket events

---

### Online Users

* When a user connects, the socket sends the userId
* Backend stores userId and socketId mapping
* Backend emits the list of online users
* Frontend updates UI dynamically

---

## API Endpoints

### Authentication

* POST /api/auth/signup
* POST /api/auth/login

### Users

* GET /api/users

### Messages

* GET /api/messages/
* POST /api/messages/

---

## Socket Events

### Backend to Frontend

* getOnlineUsers
* newMessage

---

## Security

* JWT stored in HTTP-only cookies
* Protected routes using middleware
* CORS configured for frontend-backend communication

---

## Key Concepts Used

* REST APIs
* Real-time communication using WebSockets
* State management in React
* Authentication using JWT
* Modular backend structure

---

## Authors

Dhruv Acharya 24BCE2606
Garvit Aneja 24BKT0001

---




