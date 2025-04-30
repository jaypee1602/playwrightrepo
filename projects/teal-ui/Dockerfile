# Attention: This Dockerfile is only used for internal development purposes. It is not used in the production environment.

FROM nginx:1.28.0-alpine3.21-slim

COPY projects/teal-ui/nginx.conf /etc/nginx/nginx.conf
COPY projects/teal-ui/entrypoint.sh /usr/local/sbin/

WORKDIR /usr/share/nginx/html
COPY dist/storybook/teal-ui .

ENTRYPOINT ["/usr/local/sbin/entrypoint.sh"]
