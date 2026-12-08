FROM node:26-slim as builder

WORKDIR /reverse_proxy_app/server_a

COPY package*.json ./

RUN npm ci 

COPY . .

RUN npm run build

EXPOSE 5000

ENV PORT=5000

CMD [ "node","dist/main.js" ]