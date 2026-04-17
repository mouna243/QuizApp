FROM node:20-alpine

RUN apk add --no-cache bash curl

WORKDIR /app

COPY ./frontend/quiz-app/package*.json ./

RUN npm install

COPY ./frontend/quiz-app .



EXPOSE 5173

CMD ["npm","run","dev","--","--host"]