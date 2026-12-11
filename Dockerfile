
# 1. Use Node.js 22 as the base image
FROM node:22-bookworm-slim

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy dependency definition files
COPY package*.json ./

# 4. Install production dependencies
RUN npm ci --omit=dev

# 5. Copy application source code
COPY src/ ./src/

# 6. Set production environment
ENV NODE_ENV=production

# 7. Application listens on port 4000
EXPOSE 4000

# 8. Start the application
CMD ["npm", "start"]
