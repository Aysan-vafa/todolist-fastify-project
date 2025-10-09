const taskController = require('./taskController')
const {craeteTaskSchema ,getTaskByIdSchema} = require("./taskSchema")

async function taskRoute(fastify,option) {
    fastify.get('/tasks/:id',getTaskByIdSchema,taskController.getTaskByIdController)
    fastify.post('/tasks/create',craeteTaskSchema,taskController.createTaskController)
}

module.exports = taskRoute;
