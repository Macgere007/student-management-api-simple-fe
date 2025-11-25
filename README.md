# Student Management REST API + Simple Frontend

This repository contains a Student Management REST API built with Node.js + Express (GET, POST, PUT, DELETE) and a minimal frontend (vanilla HTML/JS) that talks to the API.

Key points
- API endpoints are under /api/students
  - GET /api/students
  - GET /api/students/:id
  - POST /api/students
  - PUT /api/students/:id
  - DELETE /api/students/:id

- MongoDB (Mongoose) support is included, but the connection string is left for you to provide via MONGODB_URI in `.env`. If you don't set MONGODB_URI, the server falls back to an in-memory store so you can test the API and frontend without a DB. `src/`

- Simple frontend is served as static files from the `public/` directory. It provides a UI for listing, creating, updating and deleting students.

Quick start
1. Install
   ```
   npm install or npm i
   ```

2. Configure 
   - Copy `MONGODB_URI` credential links to `.env` 
   - Setup Cluster in MongoDB Website.
   - Ensure the Database is ready.
   - Connect to the Cluster After it's created.
   - Install Extension `MongoDB for VS Code` in VScode.
   - Open the Command Palette in VScode.
   - Search "MongoDB: Connect" on the   Command Palette and click on "Connect with Connection String." in VScode.
   - PORT defaults to 3000.

3. Run (development)
   ```
   npm run dev
   ```
   Then open http://localhost:3000 in your browser.

Frontend notes
- The frontend is a single page (public/index.html) and uses fetch() to call the API at the same origin (no extra CORS needed).
- You can create a student, edit (PUT) by clicking Edit on a row, and delete a student.

