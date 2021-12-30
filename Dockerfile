FROM nginx:1.21.5-alpine

COPY nginx.conf /etc/nginx/nginx.conf

WORKDIR /usr/share/nginx/html
COPY dist/do24/ .

# substitute variables lile '${BACKEND_BASE_URL}' with values from the environment
RUN echo "mainFileName=\"\$(ls /usr/share/nginx/html/main*.js)\" && \
envsubst '\$BACKEND_BASE_URL \$BACKEND_BASE_NAME \$BACKEND_API_VERSION \$BACKEND_BASE_TLD \$KEYCLOAK_BASE_URL \$KEYCLOAK_CLIENT_ID \$KEYCLOAK_CLIENT_SECRET' < \${mainFileName} > main.tmp && \
mv main.tmp \${mainFileName} && nginx -g 'daemon off;'" > run.sh

ENTRYPOINT ["sh", "run.sh"]
