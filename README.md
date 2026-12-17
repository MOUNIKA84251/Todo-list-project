# To-Do List Application

A full-stack To-Do List application that allows users to manage their daily tasks. Users can add, view, edit, delete, and mark tasks as completed. The application stores task details in a MySQL database.

## Features

- **Add Tasks:** Create new tasks.
- **View Tasks:** Display all saved tasks.
- **Edit Tasks:** Update existing task descriptions.
- **Delete Tasks:** Remove tasks from the list.
- **Mark as Completed:** Mark tasks as completed using a checkbox.
- **Persistent Storage:** Store tasks in MySQL so they remain available after refreshing the page.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript
- Bootstrap

**Backend**
- Node.js
- Express.js

**Database**
- MySQL

## Project Structure

```text
Todo_list_project/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── To-do list Demo.html
├── todo_db.sql
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/MOUNIKA842/Todo-list-project.git
```

### 2. Navigate to the project

```bash
cd Todo-list-project
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add your MySQL password:

```env
DB_PASSWORD=your_mysql_password
```

### 5. Set up the database

- Open MySQL Workbench.
- Create a database named `todo_db`.
- Import and execute the SQL statements from `todo_db.sql`.

### 6. Start the backend server

```bash
npm start
```

The backend server runs at:

```text
http://localhost:3000
```

### 7. Open the application

Open `To-do list Demo.html` in your browser.

## Database

**Database:** `todo_db`

**Table:** `todoItems`

| Column | Description |
|---|---|
| id | Unique task ID |
| itemDescription | Task description |
| completed | Task completion status |

## Future Improvements

- Add user authentication.
- Add task priority levels.
- Add due dates and reminders.
- Improve responsive design.

## Author

**MOUNIKA84251**

GitHub: https://github.com/MOUNIKA842

---

*This project was developed as a hands-on full-stack development project to practice frontend development, backend APIs, and database integration.*