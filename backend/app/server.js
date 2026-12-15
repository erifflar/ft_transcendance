import Fastify from 'fastify'
import jwt from '@fastify/jwt'
import dotenv from 'dotenv';
import path from 'path';
import cors from '@fastify/cors'

import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import friendRoutes from './routes/friends.js'
import messageRoutes from './routes/messages.js'
import games from './routes/games.js'
import prisma from './lib/prisma.js'


dotenv.config({ path: path.resolve(process.cwd(), '../.env') });

const fastify = Fastify({
  logger: true,
  ignoreTrailingSlash: true 
})

fastify.register(jwt, {
  secret: process.env.JWT_SECRET
})

fastify.register(cors, {
  origin: true
})


fastify.register(authRoutes, { prefix: "/api/auth"})
fastify.register(userRoutes, { prefix: '/api/users' })
// fastify.register(friendRoutes, { prefix: "/api/"})
// fastify.register(messageRoutes, { prefix: "/api/"})
// fastify.register(games, { prefix: "/api/"})

fastify.decorate('authenticate', async function (request, reply) {
    try {
      const token = await request.jwtVerify({ onlyToken: true });
  
    } catch (err) {
      reply.code(401).send({ error: 'Not authorized' })
    }
  })

try {
    await fastify.listen({ port: 3000, host: '0.0.0.0'})
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
