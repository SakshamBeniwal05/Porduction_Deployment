FROM node:26-slim as builder

WORKDIR /reverse_proxy_app/server_b

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

EXPOSE 4000

ENV PORT=4000

CMD [ "node", "dist/main.js" ]