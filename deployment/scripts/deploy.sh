#!/usr/bin/env bash

######################################################################
# @author      : Frank Förster (f.foerster@do24.eu)
# @file        : deploy
# @created     : Friday Apr 14, 2023 22:08:36 CEST
#
# @description : Manual deployment script before we have it in CI/CD
######################################################################

_error()
{
    echo "Error at: ${1} while executing '${2}'" >&2
}

trap '_error "${LINENO}" "${BASH_COMMAND}"' ERR

set -euo pipefail

if [ "${DEBUG:="false"}" == "true" ]
then
    set -x
fi

: "${TIMEOUT:=5m0s}"
: "${IMAGE_VERSION:="$(git describe --tags)"}"
: "${RELEASE:="f"}"
: "${CHART:="deployment/helm/"}"
: "${NAMESPACE:="do24-core"}"

if [ "${ACTION:="diff"}" == "deploy" ]
then
    declare -a helm_action_args=(
        upgrade --install --atomic --debug --timeout "${TIMEOUT}"
    )
elif [ "${ACTION}" == "dry-run" ]
then
    declare -a helm_action_args=(
        upgrade --install --atomic --debug --timeout "${TIMEOUT}" --dry-run
    )
else
    declare -a helm_action_args=(
        diff upgrade --allow-unreleased
    )
fi

if [ -n "${DNS_NAME:""}" ]
then
    helm_action_args+=(
        "--set" "ingress.hosts[0].host=${DNS_NAME}"
        "--set" "ingress.tls[0].hosts[0]=${DNS_NAME}"
    )
fi

context="$(kubectl config current-context)"

helm "${helm_action_args[@]}" --namespace "${NAMESPACE}" \
    --values "deployment/helm/values-${context}.yaml" \
    --set image.version="${IMAGE_VERSION}" \
    "${RELEASE}" "${CHART}"
