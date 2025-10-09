const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

module.exports={
    async  findTaskById(id) {
  return prisma.task.findUnique({
    where: { id },
  });
},

   async findTaskByTitle(title) {
return prisma.task.findFirst({
    where: { title },
  });
   },

    async createTask(data) {
     const createdTask = await prisma.task.create({data})
     return createdTask;
    },

    async findAllTasks() {
        const tasks = await prisma.task.findMany()
        // console.log('tasks:', tasks)

        return tasks;
    }

}
