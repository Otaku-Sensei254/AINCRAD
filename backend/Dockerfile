FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma/
RUN npx prisma generate

COPY . .

RUN npm run build

ENV PORT=4000
EXPOSE 4000

CMD ["npm", "run", "start:prod"]
