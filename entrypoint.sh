#!/bin/sh

set -eu

if [ "${DEBUG:=false}" = "true" ]
then
    set -x
fi

mainFileName="$(echo /usr/share/nginx/html/main*.js)"
# shellcheck disable=SC2016
envsubst '$ENVIRONMENT $BACKEND_BASE_URL $BACKEND_WS_BASE_NAME $TELEMETRY_URL $BACKEND_BASE_NAME $BACKEND_API_VERSION $BACKEND_API_VERSION_V2 $BACKEND_BASE_TLD $KEYCLOAK_BASE_URL $KEYCLOAK_CLIENT_ID $KEYCLOAK_CLIENT_SECRET $TRACING_ENABLED' <"$mainFileName" >main.tmp
mv main.tmp "${mainFileName}"
exec nginx -g 'daemon off;'
