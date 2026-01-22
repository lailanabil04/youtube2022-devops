# Build stage
FROM node:16-alpine AS build
# Node 16 is required for old react-scripts

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps \
    && npm install ajv@6 ajv-keywords@3

COPY . .
RUN npm run build

#  Production stage
FROM nginx:alpine

# Remove default config
RUN rm /etc/nginx/conf.d/default.conf

# Copy  SPA config
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Copy React build
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
