#  DevCollab - AI Powered Collaborative Developer Workspace

DevCollab is a modern full-stack collaborative platform designed for developers and teams to manage projects, communicate in real time, share files, and leverage AI assistance within secure workspaces.

It combines project management, team collaboration, real-time messaging, file sharing, and AI-powered productivity tools into a single platform.

---

#  Features

##  Authentication & Authorization

* User Registration and Login
* JWT-based Authentication
* Protected Routes
* Secure Password Hashing with bcrypt
* User Profile Management
* Avatar Support

---

##  Workspace Management

* Create Multiple Workspaces
* Invite Team Members
* Role-Based Access Control
* Workspace Isolation
* Private Workspace Environment
* Secure Member Management

Each workspace acts as an independent collaboration space where teams can work without interference from other users or organizations.

---

##  Project Management

* Create Projects
* Update Projects
* Delete Projects
* Track Project Status
* Organize Work Efficiently
* Project Details and Descriptions

---

##  Task Management

* Create Tasks
* Edit Tasks
* Delete Tasks
* Assign Tasks to Members
* Task Status Tracking
* Priority Levels
* Deadline Management

Task statuses:

* To Do
* In Progress
* Completed

---

##  Real-Time Chat System

DevCollab provides a secure chat system powered by Socket.IO.

### Features

* One-to-One Messaging
* Real-Time Communication
* Instant Message Delivery
* Automatic Message Synchronization
* Conversation History
* User-Specific Chats
* Private Communication

### Security

A logged-in user can only view:

* Their own conversations
* Messages exchanged with other participants

No other user can access or view those chats.

---

##  Notifications

* Real-Time Updates
* Workspace Activity Notifications
* Message Alerts
* Task Updates

---

##  File Management System

Users can upload and manage files within projects.

### Supported Operations

* Upload Files
* Download Files
* Delete Files
* File Metadata Storage
* File Descriptions
* Categories
* Tags

---

##  AI Assistant

One of the core functionalities of DevCollab is the AI Assistant.

### Capabilities

* Answer Programming Questions
* Explain Code
* Generate Code Snippets
* Debug Errors
* Provide Development Guidance
* Increase Developer Productivity

The AI assistant helps developers work faster without leaving the platform.

---

##  Dashboard

The dashboard provides:

* Total Projects
* Total Tasks
* Workspace Overview
* Team Activity
* Quick Access Navigation
* Productivity Insights

---

##  User Profile

Users can:

* Update Profile Information
* Upload Avatar
* Manage Personal Details
* View Workspace Information

---

#  Tech Stack

---

## Frontend

### React.js

Used for building the user interface.

### Tailwind CSS

Used for responsive and modern styling.

### React Router DOM

Used for client-side routing.

### Axios

Used for API communication.

### Context API

Used for state management.

### Socket.IO Client

Used for real-time communication.

### Lucide React

Used for icons.

---

## Backend

### Node.js

Runtime environment.

### Express.js

Backend framework used for APIs.

### JWT Authentication

Provides secure authorization.

### bcrypt.js

Password hashing and security.

### Socket.IO

Handles real-time messaging.

### Multer

Handles file uploads.

### CORS

Cross-origin resource sharing.

---

## Database

### MongoDB

Stores application data.

### Mongoose

ODM for MongoDB.

---

## Cloud Services

### Cloudinary

Stores user avatars and uploaded files.

---

#  Architecture

```
                ┌────────────────┐
                │     Client      │
                │ React + Tailwind│
                └────────┬────────┘
                         │
                  REST APIs + Socket.IO
                         │
               ┌─────────▼─────────┐
               │ Express + Node.js │
               └─────────┬─────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
   MongoDB         Socket.IO Server     Cloudinary
(Database)        (Real-time Chat)     (File Storage)
```

---

#  Project Structure

```
DevCollab/
│
├── frontend/
│
│   ├── src/
│   │
│   ├── components/
│   ├── pages/
│   ├── layouts/
│   ├── contexts/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── backend/
│
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── sockets/
│   ├── config/
│   ├── utils/
│   ├── server.js
│   └── app.js
│
└── README.md
```

---

#  Workflow

### 1. User Registration/Login

Users authenticate using JWT.

↓

### 2. Create Workspace

Users create a private workspace.

↓

### 3. Add Team Members

Invite collaborators.

↓

### 4. Create Projects

Organize work inside the workspace.

↓

### 5. Manage Tasks

Assign and track progress.

↓

### 6. Real-Time Communication

Members communicate through Socket.IO.

↓

### 7. Share Files

Upload and download project files.

↓

### 8. Use AI Assistant

Get coding help and productivity support.

---

#  Security Features

* JWT Authentication
* Password Hashing with bcrypt
* Protected Routes
* Role-Based Access Control
* Secure Workspace Isolation
* User-Specific Chat Visibility
* Private Conversations
* MongoDB Validation
* Middleware-Based Authorization

---

#  Future Enhancements

* Video Calling
* Group Chats
* Kanban Board
* Calendar Integration
* Email Notifications
* Screen Sharing
* Voice Messages
* AI Task Suggestions
* GitHub Integration
* Code Editor Collaboration
* Dark Mode Improvements
* Activity Logs

---

#  Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/devcollab.git
```

---

## Backend Setup

```bash
cd backend

npm install

npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# Environment Variables

## Backend (.env)

```env
PORT=5000

MONGO_URI=

JWT_SECRET=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

---

## Frontend (.env)

```env
VITE_API_URL=

VITE_SOCKET_URL=
```

---

# Why DevCollab?

Developers often use multiple tools for:

* Team communication
* Project management
* File sharing
* Task tracking
* AI assistance

DevCollab brings all these capabilities together into one unified platform, improving productivity, collaboration, and workflow efficiency.

---

# Author

**Harshdeep Singh**

### MERN Stack Developer

Built using:

* React.js
* Node.js
* Express.js
* MongoDB
* Socket.IO
* Tailwind CSS
* Cloudinary

---

#  DevCollab

**Collaborate. Manage. Communicate. Build Together.**
