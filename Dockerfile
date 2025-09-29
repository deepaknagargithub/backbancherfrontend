# Stage 1: Build Vite App
FROM node:22.14.0-alpine AS build

WORKDIR /app
COPY package*.json ./
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm install -g npm@11.2.0
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with NGINX
FROM nginx:alpine

# Copy the built app
COPY --from=build /app/dist /usr/share/nginx/html/content

# Copy clean server block config
COPY default.conf /etc/nginx/conf.d/default.conf

# Expose the app port
EXPOSE 8002

# Start NGINX in foreground
CMD ["nginx", "-g", "daemon off;"]

