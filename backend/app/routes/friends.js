import prisma from "../lib/prisma.js"

export default async function friendsRoutes(fastify, opts) {

    // Relations de l'utilisateur connecté uniquement, sans emails exposés
    fastify.get('/', { preHandler: [fastify.authenticate] }, async (request, reply) => {
        try {
            const mine = await prisma.friendship.findMany({
                where: {
                    OR: [
                        { senderId: request.user.id },
                        { receiverId: request.user.id }
                    ]
                },
                select: {
                    id: true,
                    status: true,
                    createdAt: true,
                    sender: { select: { id: true, username: true } },
                    receiver: { select: { id: true, username: true } }
                }
            })
            return mine
        } catch (err) {
            return reply.code(500).send({
                error: "Internal Server Error",
                message: "Friendships unavailable"
            })
        }
    })

    fastify.post('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
        const { id } = request.params

    })
    // fastify.delele('/:id', async (request, reply) => {})
    // fastify.get('/requests', async (request, reply) => {})
    // fastify.post('/:id/accept', async (request, reply) => {})
}
