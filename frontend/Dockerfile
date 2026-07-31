FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

ARG VITE_BASE_URL
ENV VITE_BASE_URL=$VITE_BASE_URL

RUN npm run build

FROM nginx:alpine

RUN touch /var/run/nginx.pid && \
    chown -R 10001:10001 /var/run/nginx.pid /var/cache/nginx /var/log/nginx /etc/nginx

COPY default.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

USER 10001

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]