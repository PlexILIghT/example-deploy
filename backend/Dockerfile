# слой для зависимостей
FROM node:26-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

# рантайм
FROM node:26-alpine
# non-root пользователь!
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --chown=app:app server.js package.json ./

USER app
EXPOSE 3000

# healthcheck заранее в образе. Можно писать, можно не писать. Зависит от ваших потребностей
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "server.js"]