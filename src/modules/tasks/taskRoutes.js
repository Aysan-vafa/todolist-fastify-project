const taskController = require('./taskController')
const {craeteTaskSchema} = require("./taskSchema")

async function taskRoute(fastify,option) {
    fastify.get('/tasks/:id',taskController.getTaskByIdController)
    fastify.post('/tasks/create',{craeteTaskSchema},taskController.createTaskController)
}

module.exports = taskRoute;
