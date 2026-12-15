import prisma from "../lib/prisma.js"
import bcrypt from 'bcrypt'

export default async function userRoutes(fastify, opts) {

  fastify.get('/', async (request, reply) => {
    const users = await prisma.user.findMany()
    const safe_users = users.map(user => {
      return {
        id: user.id,
        email: user.email,
        username: user.username
      };
    });
    return safe_users
  })

  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params;

    const user = await prisma.user.findUnique({where : { id: Number(id)}})
      return {
        id: user.id,
        username: user.username
      };
    return safe_users
  })

  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params;
    const { email, password } = request.body;
    const hashpwd = await bcrypt.hash(password, 10)

    try {
      const update_user = await prisma.user.update({
        where: { id : Number(id) },
        data: {
          email: email,
          password: hashpwd
        }
      }
      ) 
      reply.code(201)
      return {id : id, email: email}
    } catch (error) {
      return reply.code(404).send({error: "User not found"})
    }
    
  })

  fastify.delete('/:id', async (request, reply) => {
    const { id } = request.params;

    try {
      const delete_user = await prisma.user.delete(
        {
          where: { id : Number(id)},
        }
      )
      return reply.code(200).send({ 
        message: "User has been deleted",
        id: id 
      });
    } catch (error) {
        return error
    }
  })

  fastify.get('/:id/status', { preHandler: [fastify.authenticate]} , async (request, reply) => {
    const { id } = request.params;
    const user = await prisma.user.findUnique({where : { id: Number(id)}})
    reply.code(200)
    return { id: id, status: user.status }
    })
}