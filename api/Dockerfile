# 1. Use Node LTS (lightweight)
FROM node:18-alpine

# 2. Create app directory
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install dependencies
RUN npm install --legacy-peer-deps

# 5. Copy source code
COPY . .

# 6. Expose backend port
EXPOSE 8800

# 7. Start server
CMD ["npm", "start"]

