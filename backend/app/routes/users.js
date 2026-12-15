import prisma from "../lib/prisma.js"
import bcrypt from 'bcrypt'

export default async function userRoutes(fastify, opts) {

  // Liste des utilisateurs : authentification requise, aucun email exposé
  fastify.get('/', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const users = await prisma.user.findMany({
      select: { id: true, username: true, status: true }
    })
    return users
  })

  fastify.get('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const user = await prisma.user.findUnique({
      where: { id: Number(request.params.id) },
      select: { id: true, username: true, status: true }
    })
    if (!user) return reply.code(404).send({ error: "User not found" })
    return user
  })

  // Modification : uniquement son propre compte ; le mot de passe actuel est
  // exigé pour changer le mot de passe
  fastify.put('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const id = Number(request.params.id)
    if (request.user.id !== id) return reply.code(403).send({ error: "Forbidden" })

    const { email, password, currentPassword } = request.body ?? {}
    const data = {}

    if (email) {
      const taken = await prisma.user.findUnique({ where: { email } })
      if (taken && taken.id !== id) return reply.code(409).send({ error: "Email already used" })
      data.email = email
    }

    if (password) {
      if (!currentPassword) return reply.code(400).send({ error: "Current password required" })
      const me = await prisma.user.findUnique({ where: { id } })
      if (!me || !(await bcrypt.compare(currentPassword, me.password))) {
        return reply.code(401).send({ error: "Email or password incorrect" })
      }
      if (password.length < 8) return reply.code(400).send({ error: "Password too short" })
      data.password = await bcrypt.hash(password, 10)
    }

    if (Object.keys(data).length === 0) {
      return reply.code(400).send({ error: "Nothing to update" })
    }

    const updated = await prisma.user.update({ where: { id }, data })
    return { id: updated.id, email: updated.email }
  })

  // Suppression : uniquement son propre compte
  fastify.delete('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const id = Number(request.params.id)
    if (request.user.id !== id) return reply.code(403).send({ error: "Forbidden" })
    await prisma.user.delete({ where: { id } })
    return reply.code(200).send({ message: "User has been deleted", id })
  })

  fastify.get('/:id/status', { preHandler: [fastify.authenticate] }, async (request, reply) => {
    const user = await prisma.user.findUnique({
      where: { id: Number(request.params.id) },
      select: { id: true, status: true }
    })
    if (!user) return reply.code(404).send({ error: "User not found" })
    return user
  })
}
