#!/bin/sh

set -eu

#mainFileName="$(echo /usr/share/nginx/html/main*.js)"

env_vars="$(awk '
  END {
    for (name in ENVIRON) {
      if (name ~ /^BACKEND_|^KEYCLOAK_/) {
        printf "${%s}\n", name
      }
    }
  }
' </dev/null)"

echo "${env_vars}"

# envsubst "${env_vars}" <"${mainFileName}" >main.tmp
