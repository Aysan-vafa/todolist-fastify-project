const taskController = require('./taskController')
const {craeteTaskSchema ,getTaskByIdSchema , getAllTasksSchema} = require("./taskSchema")

async function taskRoute(fastify,options) {
    fastify.get('/tasks/:id',getTaskByIdSchema,taskController.getTaskByIdController)
    fastify.get('/tasks' ,getAllTasksSchema, taskController.getAllTasksController)
    fastify.post('/tasks/create',craeteTaskSchema,taskController.createTaskController)

}

module.exports = taskRoute;
