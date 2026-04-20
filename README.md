# Node MySQL API

A simple backend CRUD API built with Node.js, Express, and MySQL.

## Features

- REST API for managing tutorials
- MySQL database integration with `mysql2`
- Express-based backend structure with routes, controllers, and models
- JSON request handling with CORS enabled

## Tech Stack

- Node.js
- Express
- MySQL
- mysql2

## Project Structure

```text
.
├── app/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   └── routes/
├── server.js
├── package.json
└── package-lock.json
```

## API Endpoints

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health check |
| `POST` | `/api/tutorials` | Create a tutorial |
| `GET` | `/api/tutorials` | Get all tutorials |
| `GET` | `/api/tutorials/:id` | Get a tutorial by ID |
| `PUT` | `/api/tutorials/:id` | Update a tutorial by ID |
| `DELETE` | `/api/tutorials/:id` | Delete a tutorial by ID |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure MySQL

Update the database connection settings in `app/config/db.config.js`:

```js
module.exports = {
  HOST: "localhost",
  USER: "root",
  PASSWORD: "your-password",
  DB: "testdb"
};
```

Make sure your MySQL server is running and the target database already exists.

### 3. Create the `tutorials` table

```sql
CREATE TABLE tutorials (
  id INT NOT NULL AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  published BOOLEAN DEFAULT false,
  PRIMARY KEY (id)
);
```

### 4. Start the server

```bash
npm start
```

The server runs on `http://localhost:8080`.

## Example Request

Create a tutorial:

```bash
curl -X POST http://localhost:8080/api/tutorials \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Node MySQL CRUD",
    "description": "Backend API example",
    "published": false
  }'
```

## Publish To GitHub Without Affecting GitLab

Your current GitLab remote can stay as `origin`. Add GitHub as a second remote:

```bash
git remote add github git@github.com:<your-username>/node-mysql-api.git
```

Verify remotes:

```bash
git remote -v
```

Push to GitHub:

```bash
git push -u github main
```

This keeps GitLab untouched because `origin` still points to GitLab.

## Notes

- `node_modules` should not be committed; `.gitignore` now excludes it for future commits.
- Database credentials are currently stored in `app/config/db.config.js`. Moving them to environment variables would be a good next improvement.
