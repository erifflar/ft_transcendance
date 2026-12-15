import prisma from "../lib/prisma.js"

export default async function friendsRoutes(fastify, opts) {

    fastify.get('/', async (request, reply) => {
        try {
            const allFriends = await prisma.friendship.findMany({
                include: {
                    sender: true,
                    receiver: true
                    }
            })
            const safe_users = allFriends.map(friendship => {
                return {
                    id: friendship.id,
                    status: friendship.status,
                    createdAt: friendship.createdAt,
                    sender: {
                        id: friendship.sender.id,
                        email: friendship.sender.email,
                        username: friendship.sender.username
                    },
                    receiver: {
                        id: friendship.receiver.id,
                        email: friendship.receiver.email,
                        username: friendship.receiver.username
                    }
                }
            });
            return safe_users
        } catch (err) {
            return reply.code(500).send({ 
            error: "Internal Server Error", 
            message: "Friendships unavailable" 
                });
            }
        });
    
    fastify.post('/:id', { preHandler: [fastify.authenticate] }, async (request, reply) => {
        const { id } = request.params
        
    })
    // fastify.delele('/:id', async (request, reply) => {})
    // fastify.get('/requests', async (request, reply) => {})
    // fastify.post('/:id/accept', async (request, reply) => {})
}