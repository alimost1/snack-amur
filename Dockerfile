FROM nginx:alpine

# Copy static assets to nginx html directory
COPY . /usr/share/nginx/html

# Copy custom nginx config to listen on port 3000
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
