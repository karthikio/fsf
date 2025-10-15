# Use official Node.js LTS image
FROM node:20

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package.json and install dependencies
COPY package.json .
RUN npm install

# Copy app files
COPY . .

# Expose port
EXPOSE 3000

# Start the server
CMD ["npm", "start"]
