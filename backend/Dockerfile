# base image
FROM node:18-alpine

# set working directory
WORKDIR /app

# copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# copy application files
COPY . .

# create a directory for the SQLite database
RUN mkdir -p /app/data

# Expose backend port
EXPOSE 5000

# start backend application
CMD ["npm", "start"]