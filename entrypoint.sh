#!/bin/bash

set -euo pipefail

if [ "${DEBUG:=false}" == "true" ]
then
    set -x
fi

mainFileName="$(echo /usr/share/nginx/html/main*.js)"
envsubst '$BACKEND_BASE_URL $BACKEND_BASE_NAME $BACKEND_API_VERSION $BACKEND_BASE_TLD $KEYCLOAK_BASE_URL $KEYCLOAK_CLIENT_ID $KEYCLOAK_CLIENT_SECRET' <"${mainFileName}" >main.tmp
mv main.tmp "${mainFileName}"
exec nginx -g 'daemon off;'"
