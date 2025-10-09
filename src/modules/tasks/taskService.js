const taskRepository = require("./taskRepository")

module.exports={
    async  createTaskService(data) {
     try {
        const existTask = await taskRepository.findTaskByTitle(data.title);
        if (existTask) {
        throw new Error("Task already exits")

        }
        const newTask = await taskRepository.createTask(data);
    return newTask;

     } catch (error) {
       throw (error);

     }
    },

    async getTaskByIdService(id) {
     try{
      const task = await taskRepository.findTaskById(id);
      if(!task){
        throw new Error(`task with id:${id} not found`)
      }
      return task;
     }catch(error){
      throw error;
     }

    },

    async getAllTasksService() {
     try {
        const tasks = await taskRepository.findAllTasks();
        return tasks;
     } catch (error) {
      throw error;

     }
    },

    async updateTaskService(id,data) {
        try {
            const task = await this.getTaskByIdService(id);
            const updatedTask = await taskRepository.updateTask(task.id,data);
            return updatedTask;
        } catch (error) {
         throw error;
        }
    },

     async deleteTaskService(id) {
        try {
            const task = await this.getTaskByIdService(id);
             await taskRepository.deleteTask(task.id);
            
        } catch (error) {
         throw error;
        }
    }
}
