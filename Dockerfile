FROM nginx:1.28.0-alpine3.21-slim

COPY nginx.conf /etc/nginx/nginx.conf
COPY entrypoint.sh /usr/local/sbin/

WORKDIR /usr/share/nginx/html
COPY dist/do24/ .

ENTRYPOINT ["/usr/local/sbin/entrypoint.sh"]
