# TaskFlow — Personal Task Manager

A responsive task management web application with Create, Read, Update and Delete (CRUD) operations. Tasks are saved in the browser using `localStorage`, so they remain available after refreshing the page on the same browser/device.

## Features
- Create tasks with title, description, due date, priority and status.
- View all tasks in a clean dashboard.
- Edit existing tasks.
- Delete tasks with confirmation.
- Mark tasks as completed or move them back to in progress.
- Search tasks and filter by status.
- Dashboard counts and daily completion progress.
- Responsive layout for desktop and mobile.

## Technologies
- HTML5
- CSS3
- JavaScript (ES6)
- Browser localStorage

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. No build tools or database setup are required.

## Google AI Studio prompt used

> Build a polished, responsive Task Manager web application named “TaskFlow” using HTML, CSS and vanilla JavaScript. Create a modern dashboard layout with a left sidebar, task statistics, daily progress bar, task list, search field and status filters. Implement complete CRUD functionality: create a task, display all tasks, edit a task, and delete a task. Each task must contain a title (required), optional description, due date, priority (Low, Medium, High) and status (In progress or Completed). Add a button to toggle task completion. Persist all tasks in browser localStorage so data remains after refresh. Include form validation, delete confirmation, empty state, toast feedback, search by title/description, filters for All/In progress/Completed, and responsive styling for mobile. Use accessible labels and semantic HTML. Keep the code organized into index.html, style.css and app.js, and provide clear instructions to run the app locally. Do not use paid APIs, external databases or authentication.

## Repository

Suggested GitHub repository name: `task-manager-crud`

## Screenshots

Add screenshots of the running application to a `screenshots/` folder before submitting. Suggested files: `dashboard.png`, `create-task.png`, and `edit-task.png`.

## GitHub upload

Create a public GitHub repository named `task-manager-crud`, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Add TaskFlow CRUD task manager"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/task-manager-crud.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with your GitHub username. After pushing, copy the repository URL from GitHub for your submission.
