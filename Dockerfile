FROM nginx:1.25.1-alpine

COPY nginx.conf /etc/nginx/nginx.conf
COPY entrypoint.sh /usr/local/sbin/

WORKDIR /usr/share/nginx/html
COPY dist/do24/ .

ENTRYPOINT ["/usr/local/sbin/entrypoint.sh"]
