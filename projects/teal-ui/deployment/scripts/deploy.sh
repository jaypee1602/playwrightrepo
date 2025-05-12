#!/usr/bin/env bash

######################################################################
# @author      : Frank Förster <f.foerster@do24.eu>
# @file        : deploy.sh
# @created     : Mon May 12 14:51:51 2025
#
# @description : deploys a service
######################################################################

_error()
{
    echo "Error at: ${1} while executing '${2}'" >&2
}

trap '_error "${LINENO}" "${BASH_COMMAND}"' ERR

set -euo pipefail

if [ "${DEBUG:=false}" == "true" ]
then
    set -x
fi


main()
{
    my_dir="${0%/*}"
    : "${TIMEOUT:=5m0s}"
    : "${IMAGE_TAG:="$(git describe --tags)"}"
    : "${NAMESPACE:="do24-core"}"
    : "${RELEASE:="tu"}"
    : "${CHART:="${my_dir}/../helm/"}"
    : "${CONTEXT:="$(kubectl config current-context)"}"

    : "${AUTH:="$(op read "op://DEV/Teal UI login/hashed password")"}"

    if [ "${ACTION:="diff"}" == "deploy" ]
    then
        declare -a helm_action_args=(
            upgrade --install --atomic --timeout "$TIMEOUT"
        )
        if [ "$DEBUG" == "true" ]
        then
            helm_action_args+=("--debug")
        fi
    elif [ "$ACTION" == "dry-run" ]
    then
        declare -a helm_action_args=(
            upgrade --install --atomic --timeout "$TIMEOUT" --dry-run
        )
        if [ "$DEBUG" == "true" ]
        then
            helm_action_args+=("--debug")
        fi
    else
        declare -a helm_action_args=(
            diff upgrade --allow-unreleased
        )
    fi

    if ! helm "${helm_action_args[@]}" --namespace="$NAMESPACE" \
        --values="${CHART}/values.yaml" \
        --values="${CHART}/values-${CONTEXT}.yaml" \
        --set="image.tag=${IMAGE_TAG}" \
        --set="ingress.auth=${AUTH}" \
        "$RELEASE" "$CHART"
    then
        echo "Failed to deploy ${RELEASE} to ${NAMESPACE}" >&2
        exit 1
    fi

}

main "$@"
