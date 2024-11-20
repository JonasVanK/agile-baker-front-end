# Stage 1: Build the frontend
FROM node:23.1.0 AS build

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies
COPY package.json package-lock.json ./

# Install npm dependencies
RUN npm install

# Copy the rest of the project files
COPY ./ ./

# Build the frontend files
RUN npm run build

# Stage 2: Use Nginx to serve the files generated from the frontend build
FROM nginx:1.27.2

COPY cert.pem /etc/nginx/certs/certificate.crt
COPY  key.pem /etc/nginx/certs/certificate.key

# RUN echo "server { \
#     listen 443 ssl; \
#     server_name bakkerij2; \
#     ssl_certificate /etc/nginx/certs/certificate.crt; \
#     ssl_certificate_key /etc/nginx/certs/certificate.key; \
#     location / { \
#         root /usr/share/nginx/html; \
#         index index.html index.htm; \
#     } \
# }" > /etc/nginx/conf.d/default.conf


# Set the working directory to Nginx's default
WORKDIR /usr/share/nginx/html

# Remove the default Nginx files
RUN rm -rf ./*

# Copy the built files from the previous stage
COPY --from=build /app/build/ .

# Expose port 443
# EXPOSE 443
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
