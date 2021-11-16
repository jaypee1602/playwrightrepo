FROM nginx:1.20.1-alpine

COPY nginx.conf /etc/nginx/nginx.conf

WORKDIR /usr/share/nginx/html
COPY dist/do24/ .


RUN echo "mainFileName=\"\$(ls /usr/share/nginx/html/main-es2015*.js)\" && \
          envsubst '\$BACKEND_BASE_URL \$BACKEND_BASE_NAME \$BACKEND_API_VERSION \$BACKEND_BASE_TLD \$KEYCLOAK_BASE_URL \$KEYCLOAK_CLIENT_ID \$KEYCLOAK_CLIENT_SECRET' < \${mainFileName} > main.tmp && \
          mv main.tmp \${mainFileName} && mainFileName=\"\$(ls /usr/share/nginx/html/main-es5*.js)\" && \
          envsubst '\$BACKEND_BASE_URL \$BACKEND_BASE_NAME \$BACKEND_API_VERSION \$BACKEND_BASE_TLD \$KEYCLOAK_BASE_URL \$KEYCLOAK_CLIENT_ID \$KEYCLOAK_CLIENT_SECRET' < \${mainFileName} > main.tmp && \
          mv main.tmp \${mainFileName} && nginx -g 'daemon off;'" > run.sh

ENTRYPOINT ["sh", "run.sh"]
