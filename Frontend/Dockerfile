#Build
FROM node:18-alpine AS build
WORKDIR /code
COPY package*.json ./
RUN npm ci
COPY . /code/
RUN npm run build

#Production
FROM node:18-alpine AS production
WORKDIR /code
COPY --from=build /code/build /code/build
COPY package*.json ./
RUN npm ci --only=production
RUN npm install -g serve
EXPOSE 3000