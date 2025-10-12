# Task Management API

This project is a simple **Task Management API** built using Fastify and Prisma.
It supports full CRUD operations with schema validation, proper error handling, and a clean modular structure.

---

## Project Structure

```
project/
│── src/
│   └── modules/
│       └── tasks/
│           ├── taskRoutes.js
│           ├── taskController.js
│           ├── taskService.js
│           ├── taskRepository.js
│           └── taskSchema.js
│── prisma/
│   └── schema.prisma
│── server.js
│── package.json
│── README.md
```

---

## Installation & Run

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Install Prisma and Prisma Client
```bash
npm install prisma --save-dev
npm install @prisma/client

```

### 4.Initialize and configure Prisma
If you haven't already created your Prisma schema file:

```bash
npx prisma init
```
This will:
 - Create a prisma/ folder in the root of your project.
 - Add a schema.prisma file inside the prisma folder.
 - Generate a .env file in the project root for your database connection URL.

### 5. Setup the database
Open the generated .env file and add your database connection string.
For example, if you're using PostgreSQL.

```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/taskdb?schema=public"
```
 Replace USER and PASSWORD with your actual database credentials.

### 6.Apply Prisma schema to the database
- Option 1: Quick development (no migration history)
```bash
npx prisma db push
```
This command pushes your current Prisma schema to the database without creating migration files.

- Option 2: With migration (recommended for production)
```bash
npx prisma migrate dev --name init

```
This command:
- Creates a migration file inside prisma/migrations/
- Applies the migration to your database
- Updates the Prisma Client automatically


### 7. Start the server
```bash
npm run dev
```
or:
```bash
node server.js
```

---

## API Endpoints

### 1. Create a Task
```
POST /tasks
```

**Request Body**:
```json
{
  "title": "Learn Fastify",
  "status": "todo",
  "description": "Read the official docs"
}
```

**Response 201**:
```json
{
  "statusCode": 201,
  "message": "Task created successfully.",
  "data": {
    "id": "uuid",
    "title": "Learn Fastify",
    "status": "todo",
    "description": "Read the official docs",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:00:00.000Z"
  }
}
```

**Response 409** (if title already exists):
```json
{
  "statusCode": 409,
  "message": "Task already exits"
}
```

---

### 2. Get All Tasks
```
GET /tasks
```

**Response 200**:
```json
{
  "statusCode": 200,
  "message": "Tasks fetched successfully",
  "data": [
    {
      "id": "uuid",
      "title": "Learn Fastify",
      "description": "Read the official docs",
      "status": "todo",
      "createdAt": "2025-10-09T10:00:00.000Z",
      "updatedAt": "2025-10-09T10:00:00.000Z"
    }
  ]
}
```

---

### 3. Get a Task by ID
```
GET /tasks/:id
```

**Response 200**:
```json
{
  "statusCode": 200,
  "message": "Task fetched successfully",
  "data": {
    "id": "uuid",
    "title": "Learn Fastify",
    "description": "Read the official docs",
    "status": "todo",
    "createdAt": "2025-10-09T10:00:00.000Z",
    "updatedAt": "2025-10-09T10:00:00.000Z"
  }
}
```

**Response 404**:
```json
{
  "statusCode": 404,
  "message": "task with id:... not found"
}
```

---

### 4. Update a Task
```
PATCH /tasks/:id
```

**Request Body** (can be partial):
```json
{
  "status": "done",
  "description": "Completed successfully"
}
```

**Response 200**:
```json
{
  "statusCode": 200,
  "message": "Task updated successfully",
  "data": {
    "id": "uuid",
    "title": "Learn Fastify",
    "description": "Completed successfully",
    "status": "done",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Response 404**:
```json
{
  "statusCode": 404,
  "message": "task with id:... not found"
}
```

---

### 5. Delete a Task
```
DELETE /tasks/:id
```

**Response 200**:
```json
{
  "statusCode": 200,
  "message": "Task deleted successfully"
}
```

**Response 404**:
```json
{
  "statusCode": 404,
  "message": "task with id:... not found"
}
```

---

## HTTP Status Codes

| Status Code | Meaning                    | Usage                                     |
|-------------|----------------------------|--------------------------------------------|
| `200`       | OK                         | Successful GET, PATCH, DELETE              |
| `201`       | Created                    | Successfully created a new record         |
| `400`       | Bad Request                | Invalid input (validation errors)         |
| `404`       | Not Found                  | Record with given ID not found            |
| `409`       | Conflict                   | Duplicate title when creating a task      |
| `500`       | Internal Server Error      | Unexpected server errors                  |

---

## Error Handling

This project uses simple error handling inside each controller using `try/catch` blocks and basic conditional checks.

### Example

```javascript
async function getTaskByIdController(req, res) {
  try {
    const id = req.params.id;
    const task = await taskService.getTaskByIdService(id);

    res.status(200).send({
      statusCode: 200,
      message: 'Task fetched successfully',
      data: task
    });
  } catch (error) {
    if (error.message.includes('not found')) {
      res.status(404).send({
        statusCode: 404,
        message: error.message
      });
    } else {
      res.status(500).send({
        statusCode: 500,
        message: 'Internal Server Error'
      });
    }
  }
}
```
- Validation errors are automatically handled by Fastify schema validation.
- All other unexpected errors return 500 with a generic message.

---

## Testing with Postman or Curl

Example:

```bash
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"New Task","status":"todo"}'
```

---

## Dependencies

```json
{
  "dependencies": {
    "@prisma/client": "^6.17.0",
    "fastify": "^5.6.1",
    "nodemon": "^3.1.10"
  },
  "devDependencies": {
    "prisma": "^6.17.0"
  }
}
```

- **Fastify** — web framework for handling requests and responses
- **Prisma** — ORM for interacting with the PostgreSQL database
- **Nodemon** — automatically restarts the server on file changes

---

## Available Scripts

| Command                | Description                                   |
|-------------------------|-----------------------------------------------|
| `npm install`           | Install all dependencies                      |
| `npm start`             | Start the server with nodemon                 |
| `npx prisma migrate dev`| Run Prisma migrations                         |
| `npx prisma studio`     | Open Prisma Studio GUI                        |

 By default, the server runs on **http://localhost:3000**

 Notes:
- The project follows a **modular architecture**: Controller, Service, Repository, and Schema are separated.
- Error codes and response formats are standardized.
- Fastify schema validation is used to validate request data.

---

- **Author:** Aysan vafa
- Date: 2025
- Technologies: Fastify, Prisma, PostgreSQL, Node.js
