# Personal CRM

## Intern Details

**Name:** Chetan Bhivate
**Intern ID:** CITS2466

---

## Overview

Personal CRM is a full-stack Customer Relationship Management (CRM) application developed using React.js, Node.js, Express.js, MySQL, JWT Authentication, and Bootstrap. The application enables users to securely manage their contacts through a modern and responsive interface.

---

## Features

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Add Contacts
* View Contacts
* Update Contacts
* Delete Contacts
* MySQL Database Integration
* Responsive Bootstrap UI

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap

### Backend

* Node.js
* Express.js
* MySQL
* JWT (JSON Web Token)
* bcrypt

---

## Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Register Page

![Register Page](screenshots/register.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Contacts Management

![Contacts](screenshots/contacts.png)

---

## Project Structure

```text
personal-crm/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   └── contacts.png
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Chetan-dev306/personal-crm.git
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Backend Setup

```bash
cd server
npm install
node server.js
```

---

## Environment Variables

Create a `.env` file inside the server folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=crm
DB_PORT=3306
JWT_SECRET=your_secret_key
```

---

## API Endpoints

### Authentication

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register User |
| POST   | /api/auth/login    | Login User    |

### Contacts

| Method | Endpoint          | Description    |
| ------ | ----------------- | -------------- |
| GET    | /api/contacts     | Get Contacts   |
| POST   | /api/contacts     | Add Contact    |
| PUT    | /api/contacts/:id | Update Contact |
| DELETE | /api/contacts/:id | Delete Contact |

---

## Learning Outcomes

* Full Stack Web Development
* REST API Development
* JWT Authentication
* React State Management
* MySQL Database Operations
* CRUD Functionality
* Bootstrap UI Design
* Secure Backend Development

---

## Author

**Chetan Bhivate**

GitHub Profile: https://github.com/Chetan-dev306

Project Repository: https://github.com/Chetan-dev306/personal-crm
