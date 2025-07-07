#!/bin/sh

set -eu

if [ "${DEBUG:=false}" = "true" ]
then
    set -x
fi

exec nginx -g 'daemon off;'
