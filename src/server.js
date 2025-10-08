const fastify = require("fastify")({ logger: true});

fastify.get('/',async(req,res)=>{
    return{message : "Hello"}
});

const start = async () => {
      try {
        await fastify.listen({port : 3000})
        console.log("server running")
      } catch (error) {
        fastify.log.error(error());
        process.exit(1)
      }
};


start();
