# TaskPlanet Social - Mini Social Post Application

This is a full-stack web application built as part of the 3W Full Stack Internship Assignment. It features user authentication, post creation (text and image), a public feed, and real-time like/comment interactions with an optimistic UI.

## Tech Stack
- **Frontend**: React.js, Vite, Material UI (MUI), Axios, React Router DOM
- **Backend**: Node.js, Express, Mongoose, JWT Auth, Multer (Image Uploads)
- **Database**: MongoDB

## Local Setup Instructions

### 1. Prerequisites
- [Node.js](https://nodejs.org/en/) installed on your machine
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (or an Atlas connection string)

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update the `.env` file with your `MONGO_URI` if you are using MongoDB Atlas instead of a local database.
4. Start the server:
   ```bash
   npm start
   # or for development with nodemon:
   npx nodemon server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 4. Access the Application
Open your browser and navigate to `http://localhost:5173`. You can now register a user, log in, create posts, and interact with the feed!

---

## Deployment Guide (For Submission)

### 1. GitHub Repository
1. Initialize a Git repository in the root folder (`taskplanet-clone`):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Create a new public repository on GitHub and push your code:
   ```bash
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```

### 2. Backend Deployment (Render)
1. Go to [Render](https://render.com/) and create a new **Web Service**.
2. Connect your GitHub repository and select the `backend` directory as the Root Directory.
3. Set the build command to `npm install` and the start command to `node server.js`.
4. Add Environment Variables (`MONGO_URI`, `JWT_SECRET`, `PORT=5000`).
5. *Note: Since Render uses an ephemeral file system, local image uploads via Multer will disappear after a restart. For production, you may want to swap Multer's disk storage for Cloudinary or AWS S3.*

### 3. Frontend Deployment (Vercel / Netlify)
1. Before deploying, update the API base URL in `frontend/src/context/AuthContext.jsx`, `CreatePost.jsx`, `PostCard.jsx`, and `Feed.jsx` from `http://localhost:5000` to your deployed Render URL.
2. Go to [Vercel](https://vercel.com/) or [Netlify](https://netlify.com/) and create a new project.
3. Select your GitHub repository and set the Root Directory to `frontend`.
4. The build command will automatically be detected as `npm run build` and the output directory as `dist`. Deploy!

### 4. Database (MongoDB Atlas)
Ensure your MongoDB Atlas cluster allows network access from anywhere (`0.0.0.0/0`) so that Render can connect to it. Get the connection string and put it in your Render Environment Variables.

Good luck with your submission!
