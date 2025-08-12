# Data Drive System (MERN)

A MERN stack (MongoDB, Express.js, React.js, Node.js) project inspired by Google Drive, allowing users to perform CRUD operations on files and folders, with support for nested folders and file uploads.

---

## Features

- User registration and login with JWT authentication  
- Create, read, update, and delete files and folders  
- Nested folders with unlimited depth (folders inside folders)  
- File upload and download support using Multer  
- MongoDB as database with Mongoose ORM  
- Clear project structure separating controllers, services, routes, middlewares, and models  
- Raw MongoDB database dump included for easy restoration  

---

## Project Structure

- `/server` — Backend Express.js server  
- `/client` — React.js frontend app  
- `/db_dump` — MongoDB export JSON files for collections (users, folders, files)  
- `/docs` — Additional documentation and project notes  

---

## Prerequisites

- Node.js (v14 or later recommended)  
- npm (comes with Node.js)  
- MongoDB installed and running locally or accessible remotely  
- (Optional) MongoDB Compass for GUI database management  

---

## Installation and Setup

### Backend

1. Open terminal and navigate to the server folder:
    ```bash
    cd server
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Create a `.env` file in the `server` directory with the following contents (you can rename `.env.example`):
    ```
    PORT=8000
    MONGO_URI=mongodb://localhost:27017/data_drive
    JWT_SECRET=your_jwt_secret_here
    ```
4. Start the backend server with:
    ```bash
    npm run dev
    ```
   This will start the server on `http://localhost:8000` and watch for file changes.

---

### Frontend

1. Open another terminal and navigate to the client folder:
    ```bash
    cd client
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
    Create a `.env` file based on `.env.example` or copy paste .env.example in your created .env

3. Start the React development server:
    ```bash
    npm start
    ```
4. The frontend app will open at `http://localhost:3000` by default.

---

## Database Details

- **Database name:** `data_drive`  
- **Collections:**  
  - `users`  
  - `folders`  
  - `files`  

---

## Importing Database Dump

The `/db_dump` folder contains JSON export files for each collection:  
- `users.json`  
- `folders.json`  
- `files.json`  

### How to import using `mongoimport`

Make sure your MongoDB server is running, then run these commands from your project root or the folder containing the dump files:

```bash
mongoimport --db data_drive --collection users --file ./db_dump/users.json --jsonArray
mongoimport --db data_drive --collection folders --file ./db_dump/folders.json --jsonArray
mongoimport --db data_drive --collection files --file ./db_dump/files.json --jsonArray
