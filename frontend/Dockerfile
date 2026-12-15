# Étape 1 : build de l'app Vue avec Vite (nécessite Node, mais seulement pour builder)
FROM node:20-alpine
WORKDIR /app


# Les variables VITE_* sont figées DANS le bundle au moment du build,
# pas lues au runtime -- d'où le passage en ARG/ENV avant "npm run build".
# ARG VITE_API_URL=/api
# ENV VITE_API_URL=$VITE_API_URL
CMD ["sh", "-c", "npm install && npm run dev"]

# CMD ["sleep", "1000000000"]