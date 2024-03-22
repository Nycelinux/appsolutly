FROM node:current-alpine

# Set working directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm install



# Bundle app source
COPY . .

# Expose port
EXPOSE 5000

# Give the path of your endpoint
#ENTRYPOINT ["nodemon", "server.js"]
CMD ["npm", "start"]