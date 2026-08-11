# Stage 1: Build the React Application menggunakan Vite
FROM node:20-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve standard HTML/JS via Nginx yang sangat ringan
FROM nginx:alpine
# Hapus default Nginx static assets
RUN rm -rf /usr/share/nginx/html/*
# Copy hasil build production ke webroot Nginx
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
# Menjalankan Nginx secara foreground sehingga Docker container tetap hidup
CMD ["nginx", "-g", "daemon off;"]
