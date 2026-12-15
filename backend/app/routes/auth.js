import prisma from '../lib/prisma.js'
import bcrypt from 'bcrypt'
import jwt from '@fastify/jwt'


export default async function authRoutes(fastify, opts) {
    const createUserSchema = {
    body: {
      type: 'object',
      required: ['email', 'password', 'username'],
      properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 8 },
        username: { 
          type: 'string', 
          minLength: 1,
          pattern: '^[^\\s]+$' 
        }
      },
      additionalProperties: false
    },
    response: {
      201: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          email: { type: 'string' }
        }
      }
    }
  }

  const loginUserSchema = {
    body: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string'}
      },
      additionalProperties: false
    }
  }

  fastify.post('/register', {schema: createUserSchema }, async (request, reply) => {
      const { email, password, username } = request.body

      const exist = await prisma.user.findUnique({where: {email : email}})
      if (exist) {
        reply.code(409)
        return { error: "Email already used"}
      }
      const hashpwd = await bcrypt.hash(password, 10)

      const new_user = await prisma.user.create({
        data: { email: email, password: hashpwd, username: username}
      })

      reply.code(201)
      return { id: new_user.id, email: new_user.email }
  })

  fastify.post('/login', { schema: loginUserSchema }, async (request, reply) => {
    const { email, password } = request.body

    const exist = await prisma.user.findUnique({ where: { email: email }})
    if (!exist) {
      reply.code(401)
      return { error: "Email or password incorrect"}
    }
      
    const validPWD = await bcrypt.compare(password, exist.password)
    if (!validPWD) {
      reply.code(401)
      return { error: "Email or password incorrect"}
    }

    await prisma.user.update({
      where: { id: exist.id },
      data: { status: true }
    })

    const token = fastify.jwt.sign({ id: exist.id, username: exist.username }, { expiresIn: '15min'})
    const refreshtoken = fastify.jwt.sign({ id: exist.id, username: exist.username }, { expiresIn: '7d'})
    reply.code(200)
    return { token, refreshtoken }
  })

  fastify.post('/logout', async (request, reply) => {
      try {
        const token = await request.jwtVerify({ onlyToken: true });

        await prisma.user.update({
          where: { id: request.user.id },
          data: { status: false }
        })

        return { message: "disconnected succesfull" };
    } catch (err) {
      return reply.code(400).send({ error: "Invalid Token" });
    }
  });

  fastify.get('/me', { preHandler: [fastify.authenticate] }, async (request, reply) => {
      try {
        const user = await prisma.user.findUnique(
          {
            where : { id: request.user.id},
            select: { id: true, email: true, username: true }
          }
        )
        return user
      } catch (err) {
        return reply.code(400).send({ error: "Invalid Token" });
      }
  })
}