# AgileFlow - MERN Collaborative Project Management Tool

AgileFlow is a full-stack, real-time project management dashboard built with the MERN stack (MongoDB, Express, React, Node.js). It features secure user authentication, interactive Kanban boards with drag-and-drop, and real-time updates across multiple clients via Socket.io.

## Features

- User Authentication (Registration & Login) using JWT and bcrypt.
- Create and manage projects with custom Kanban columns.
- Add, edit, and move tasks across columns with drag-and-drop capability.
- Invite and collaborate with other users on projects.
- Real-time updates: whenever any user moves a task, the board updates instantly for everyone looking at it using WebSockets.

## Tech Stack

### Frontend
- **React.js** (built with Vite for faster development)
- **Tailwind CSS** for responsive styling
- **React Router** for client-side routing
- **Redux Toolkit** for state management
- **@hello-pangea/dnd** for modern drag and drop functionality

### Backend
- **Node.js & Express** for the RESTful API
- **MongoDB & Mongoose** for the database and object modeling
- **Socket.io** for real-time bidirectional event-based communication
- **JSON Web Tokens (JWT)** for securing endpoints

## Getting Started Locally

### Prerequisites
- Node.js installed
- MongoDB Atlas cluster URL (or a local MongoDB instance running on port 27017)

### Installation

1. Clone the repository:
   ```sh
   git clone <your-github-repo-url>
   cd project
   ```

2. Install backend dependencies:
   ```sh
   cd backend
   npm install
   ```

3. Setup backend environment variables:
   - Create a `.env` file in the `backend/` directory.
   - Add the following keys:
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=any_secure_random_string
     ```

4. Install frontend dependencies:
   ```sh
   cd ../frontend
   npm install
   ```

### Running the App

1. **Start the Backend Server (Port 5000)**
   ```sh
   cd backend
   npm run dev
   ```

2. **Start the Frontend Server (Port 5173)**
   ```sh
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173` to see the application!
