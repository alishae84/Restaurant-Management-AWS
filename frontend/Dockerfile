
FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 80

RUN npm install -g serve

CMD ["serve", "-s", "dist", "-l", "80"]
