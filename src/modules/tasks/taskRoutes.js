const taskController = require('./taskController')
const {createTaskSchema ,getTaskByIdSchema , getAllTasksSchema , updateTaskSchema, deleteTaskSchema} = require("./taskSchema")

async function taskRoute(fastify,options) {
    fastify.get('/tasks/:id',getTaskByIdSchema,taskController.getTaskByIdController)
    fastify.get('/tasks' ,getAllTasksSchema, taskController.getAllTasksController)
    fastify.post('/tasks/create',createTaskSchema,taskController.createTaskController)
    fastify.put('/tasks/:id' ,updateTaskSchema,taskController.updateTaskController)
    fastify.delete('/tasks/:id' ,deleteTaskSchema,taskController.deleteTaskController)
}

module.exports = taskRoute;
