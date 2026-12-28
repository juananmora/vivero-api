# The image of a release: built once by Jenkins and promoted as it is from dev to pro.
# What changes per environment (APP_ENV) is given when it starts.
FROM node:24-alpine
WORKDIR /home/node
COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src
USER 1000
ENV NODE_ENV=production PORT=3000
EXPOSE 3000
CMD ["node", "src/main.js"]
