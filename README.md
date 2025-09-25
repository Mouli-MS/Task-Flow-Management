A full-stack MERN (MongoDB, Express, React, Node.js) application for admin login, agent management, and distributing CSV lists to agents.


## Features

- **Admin Login**: Secure authentication with JWT tokens.
- 
- **Agent Management**: Create agents with name, email, mobile, and password.
- **List Distribution**: Upload CSV/XLSX/XLS files (columns: FirstName, Phone, Notes) and distribute items equally among agents.
- **Dashboard**: View agents and their assigned lists.

## Tech Stack
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Multer, csv-parser, xlsx
- Frontend: React, React Router, Axios, Tailwind CSS

## Installation
1. Clone the repository: `git clone <your-repo-url>`
2. Install MongoDB and start the service (`mongod`).
3. **Backend Setup**:
   - `cd backend`
   - `npm install`
   - Copy `.env.example` to `.env` and configure `MONGO_URI` and `JWT_SECRET`.
   - `npm run seed` (creates admin user: admin@example.com / admin123)
   - `npm start` (runs on http://localhost:5000)
4. **Frontend Setup**:
   - `cd frontend`
   - `npm install`
   - `npm start` (runs on http://localhost:3000)

## Usage
- Login at http://localhost:3000 using admin credentials.
- Add agents via the dashboard form.
- Upload a CSV file to distribute lists equally (e.g., 25 items to 5 agents = 5 each).
- View and expand agent lists in the table.

## Screen shots
<img width="1917" height="829" alt="image" src="https://github.com/user-attachments/assets/e0b26a52-2f68-414d-92c9-3b42f6ce098d" />
<img width="1919" height="779" alt="image" src="https://github.com/user-attachments/assets/90c5896a-e1d3-46c3-99d7-28be37416fd4" />
<img width="1891" height="853" alt="image" src="https://github.com/user-attachments/assets/9cfc3650-1dd7-4c48-b7f1-0954b6d4c709" />
<img width="1893" height="854" alt="image" src="https://github.com/user-attachments/assets/7e07539a-8707-4558-964e-faee0a51cd8e" />
<img width="1894" height="852" alt="image" src="https://github.com/user-attachments/assets/49162a08-62e8-419f-8481-ae42eb1adaeb" />






