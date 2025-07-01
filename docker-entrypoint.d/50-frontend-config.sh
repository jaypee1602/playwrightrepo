#!/bin/sh

set -eu

awk '
  END {
    printf "{"
    comma = ""
    for (env_var in ENVIRON) {
      if (env_var ~ /^BACKEND_|^KEYCLOAK_/) {
        value = ENVIRON[env_var]
        env_var = tolower(env_var)
        n = split(env_var, words, "_")
        conf_var = words[1]
        for (i = 2; i <= n; i++) {
          conf_var = conf_var toupper(substr(words[i], 1, 1)) substr(words[i], 2)
        }
        printf "%s\"%s\": \"%s\"", comma, conf_var, value
        comma = ","
      }
    }
    printf "}\n"
  }
' </dev/null
