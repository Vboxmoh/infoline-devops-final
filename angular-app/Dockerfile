# Phase 1 : Build Angular
FROM node:20 AS build

WORKDIR /app

COPY package.json .

RUN npm install

COPY . /app/

RUN npm run build

# Phase 2 : Serve avec nginx
FROM nginx:latest

COPY --from=build /app/dist/angular-app/browser /usr/share/nginx/html

EXPOSE 80
