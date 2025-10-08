
craeteTaskSchema ={
    schema:{
        body:{
            type :'object',
            required :['title','status'],
            properties:{
                title :{type:'string' , minLength:3 , maxLength:100},
                status :{type:'string',  enum: ["pending", "in_progress", "done"]},
                description :{type:'string', maxLength:250}

            }
        },
        response:{
            201:{
                type :'object',
                properties:{
                    id:{type:'string'},
                    title:{type:'string'},
                    status:{type:'string'},
                    description:{type:'string'},
                    createdAt:{type:'string'},
                    updatedAt:{type:'string'}
                }

            }
        }
    }

}
module.exports ={craeteTaskSchema}
