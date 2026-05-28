# Internship Project: Database Integration Backend

This repository contains a full-stack internship project demonstrating database integration with a Node.js backend and a beautiful frontend dashboard. It showcases core skills in working with Databases, data storage, and complete CRUD (Create, Read, Update, Delete) operations.

## Features

- **Node.js & Express Backend**: A lightweight, robust REST API.
- **SQLite Database**: A serverless relational database (`database.sqlite`) to securely store and manage records.
- **Dynamic Frontend Dashboard**: A modern, responsive UI built with HTML/CSS/JS featuring a Glassmorphism design and dark theme.
- **Full CRUD Support**: 
  - **Create**: Add new records directly from the UI.
  - **Read**: Fetch and view all stored records.
  - **Update**: (Supported by API via `PUT /items/:id`)
  - **Delete**: Remove records safely from the dashboard.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3 (CSS Variables, Flexbox, Grid), Vanilla JavaScript (Fetch API)

## Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your computer.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/lokeshaadi06-bot/Task-3-Lokesh_thakur.git
   cd Task-3-Lokesh_thakur
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/items` | Fetch all records |
| `GET` | `/items/:id` | Fetch a single record by ID |
| `POST` | `/items` | Create a new record |
| `PUT` | `/items/:id` | Update an existing record |
| `DELETE`| `/items/:id` | Delete a record |

## Project Structure

```
├── public/
│   └── index.html      # Frontend Dashboard UI
├── server.js           # Express Server & API logic
├── database.sqlite     # SQLite Database (auto-generated)
├── package.json        # NPM dependencies & scripts
└── README.md           # Project documentation
```
