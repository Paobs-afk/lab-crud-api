This project guides you through building a complete RESTful API using Express.js and MySQL. The API manages student records with full CRUD functionality—Create, Read, Update, and Delete. It emphasizes clean architecture, modular code organization, and proper database interaction.

Setup Steps
1. Create the MySQL Database
- Use XAMPP GUI or Terminal to create a database named something like student_db.
- Create a table students with the following fields:
- id (Primary Key, Auto Increment)
- name (VARCHAR)
- email (VARCHAR)
- course (VARCHAR)
- year_level (INT)
2. Initialize Express Project
- Run npm init -y to start the Node.js project.
- Install dependencies:
npm install express mysql2 cors


3. Create Base Files
- server.js: Entry point of the app
- db.js: MySQL connection setup
- routes/studentRoutes.js: Route definitions
- controllers/studentController.js: Logic for each endpoint
4. Enable CORS and Health Check
- Add CORS middleware in server.js
- Create a basic /health route to confirm server and DB connectivity

How to Run
- Start MySQL server (via XAMPP or terminal)
- Run the Node.js server:
node server.js
- Use Postman or cURL to test endpoints

API Endpoints
|  |  |  | 
|  | /health |  | 
|  | /students |  | 
|  | /students |  | 
|  | /students/:id |  | 
|  | /students/:id |  | 
|  | /students/:id |  | 





