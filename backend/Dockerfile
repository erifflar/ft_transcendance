FROM node:20-alpine

WORKDIR /app

EXPOSE 3000
EXPOSE 5555

CMD ["sh", "-c", "npm install && npx prisma generate && npx prisma migrate deploy && node server.js"]
