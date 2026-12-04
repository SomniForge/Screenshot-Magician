FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
ARG VITE_KOFI_URL
ENV VITE_KOFI_URL=$VITE_KOFI_URL
# Google Analytics tag; leave unset for production's default, set to "" to disable (staging).
ARG VITE_GA_ID=G-5692SEBW21
ENV VITE_GA_ID=$VITE_GA_ID
RUN npm run build

FROM nginx:stable-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx-spa.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
