# Container for running the Vite preview server
# Usage:
# 1) Build: docker build -t prima-recipe .
# 2) Run:   docker run -p 5173:5173 prima-recipe

FROM node:18-alpine AS dev
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 5173
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
