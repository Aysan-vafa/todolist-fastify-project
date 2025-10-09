const { Status } = require("@prisma/client")

const createTaskSchema ={
    schema:{
        body:{
            type :'object',
            required :['title','status'],
            properties:{
                title :{type:'string' , minLength:3 , maxLength:100},
                status :{type:'string',  enum: ["todo", "in_progress", "done"]},
                description :{type:'string', maxLength:250}

            }
        },
       response:{
    201:{
        type:'object',
        properties:{
            statusCode: { type:'number' },
            message: { type:'string' },
            data: {
                type: 'object',
                properties:{
                    id:{type:'string'},
                    title:{type:'string'},
                    status:{type:'string'},
                    description:{type:'string', nullable:true},
                    createdAt:{type:'string'},
                    updatedAt:{type:'string'}
                }
            }
        }
    }
}

    }

}
const getTaskByIdSchema={
    schema:{
    params:{
        type:'object',
        required:['id'],
        properties:{
            id:{type:'string',format:'uuid'}
        }
       },

       response:{
        200: {
        type: 'object',
        properties: {
          statusCode: { type: 'number' },
          message: { type: 'string' },
          data: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              title: { type: 'string' },
              description: { type: 'string', nullable: true },
              status: { type: 'string' },
              createdAt: { type: 'string' },
              updatedAt: { type: 'string' }
            }
          }
        }
      },
        400:{
        type: 'object',
        properties: {
          statusCode: { type: 'number' },
          message: { type: 'string' }
        }
        }
       }
    }}

 const getAllTasksSchema ={
        response: {
  200: {
    type: 'array',
    items: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        title: { type: 'string' },
        description: { type: 'string', nullable: true },
        status: { type: 'string' },
        createdAt: { type: 'string' },
        updatedAt: { type: 'string' }
      }
    }
  }
}
    }

const updateTaskSchema = {
  schema: {
    params: {
      type: 'object',
      required: ['id'],
      properties: {
        id: { type: 'string', format: 'uuid' }
      }
    },
    body: {
      type: 'object',
      required: ['title', 'status', 'description'],
      properties: {
        title: { type: 'string', minLength: 3, maxLength: 100 },
        description: { type: 'string', maxLength: 250, nullable: true },
        status: { type: 'string', enum: ['todo', 'in_progress', 'done'] }
      }
    },
    response: {
      200: {
        type: 'object',
        properties: {
          statusCode: { type: 'number' },
          message: { type: 'string' },
          data: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              title: { type: 'string' },
              description: { type: 'string', nullable: true },
              status: { type: 'string' },
              createdAt: { type: 'string' },
              updatedAt: { type: 'string' }
            }
          }
        }
      },
      404: {
        type: 'object',
        properties: {
          statusCode: { type: 'number' },
          message: { type: 'string' }
        }
      }
    }
  }
};

const deleteTaskSchema={
    schema:{
        params:{
            type:'object',
            required:['id'],
            properties:{
                id:{type:'string' , format:'uuid'}
            }
        },
            response:{
                200:{
                type:'object',
                properties:{
                    statusCode:{type :'number'},
                    message:{type: 'string'},
                    data:{
                        type:'object',
                        properties:{
                            id:{type:'string'},
                            title:{type:'string'},
                            status:{type:'string'},
                            description:{type:'string',nullable:true},
                            id:{type:'string'},
                            createdAt:{type:'string'},
                             updatedAt:{type:'string'},
                        }
                    }
                }

            },
            400:{
                type:'object',
                properties:{
                    statusCode:{type :'number'},
                    message:{type : 'string'}
                }
            }
        }
        }
    }

module.exports ={createTaskSchema ,getTaskByIdSchema ,getAllTasksSchema, updateTaskSchema ,deleteTaskSchema}
