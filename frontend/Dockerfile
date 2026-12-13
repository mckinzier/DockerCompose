# base image
FROM node:18-alpine

# set working directory
WORKDIR /app

# copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# copy application files
COPY . .

# build production application
RUN npm run build

# Serve production files with nginx
FROM nginx:alpine

# Copy built files from first stage
COPY --from=0 /app/dist /usr/share/nginx/html

# Expose Nginx default port
EXPOSE 80

# start Nginx
CMD ["nginx", "-g", "daemon off;"]