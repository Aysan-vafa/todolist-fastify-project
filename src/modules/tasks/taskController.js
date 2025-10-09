const taskService = require("./taskService")


module.exports={
    async getTaskByIdController(req,res) {
      try{
    const id =req.params.id;
    const task = await taskService.getTaskByIdService(id)
    res.status(200).send({ stausCode: 200 , message:'Task fetched successfully', data:task})
      }catch(error){
    if (error.message.includes('not found')) {
      res.status(404).send({ stausCode: 404 , message: error.message})
    }
    res.status(500).send({ statusCode:500 , message: "Internal Server Error"   })
      }
    },

   async createTaskController(req, res){
    try {
        const { title ,description ,status } = req.body;
        const task = await taskService.createTaskService({ title ,description ,status })
        res.status(201).send({stausCode: 201, message: 'Task created successfully.', data: task})
    } catch (error) {
     if (error.message.includes("Task already exits.")) {
      res.status(409).send({ statusCode: 409 , message: error.message });
    } else {
      res.status(500).send({ statusCode: 500 , message: "Internal Server Error" });

    }
    }
   },

   async getAllTasksController(req , res) {
    try{
    const tasks = await taskService.getAllTasksService()
    res.status(200).send({ statusCode: 200 , message:'Tasks fetched successfully', data: tasks })
   }catch(error){
    res.status(500).send({ statusCode: 500, message:'Internal Server Error'})
   }
}

}
