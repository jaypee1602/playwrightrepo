
!!! FIXME

# MS01 microservice

Microservice example (based on http-echo server) with ingress support and Basic Auth

### Prerequisites

- Kubernetes 1.16+
- Nginx Ingress controller (optional)
- Helm 3


### Installing the Chart

To install the `my-release` deployment from chart's directory:
```bash
$ helm install my-release .
```

The command deploys MS01 chart in the default configuration. Follow the [configuration](#configuration) section to see parameters that can be configured during installation.

> **Tip**: List all releases using `helm list`


### Uninstalling the Chart

To uninstall/delete the `my-release` deployment:
```bash
$ helm delete my-release
```

The command removes all the Kubernetes components associated with the chart and deletes the release.


### Configuration

The following table lists the configurable parameters of the MS01 chart and their default values.

| Parameter                            | Description                                                                                  | Default                                                       |
| ------------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `image.repository`                   | Application image repository                                                                 | `ealen/echo-server`                                           |
| `image.version`                      | Application image tag                                                                        | `{TAG_NAME}`                                                  |
| `image.pullPolicy`                   | Image pull policy                                                                            | `IfNotPresent`                                                |
| `image.pullSecrets`                  | Specify docker-registry secret names as an array                                             | `[]` (does not add image pull secrets to deployed pods)       |
| `nameOverride`                       | String to partially override ms01.fullname template with a string (will prepend the release name) | `nil`                                                    |
| `fullnameOverride`                   | String to fully override ms01.fullname template with a string                                | `nil`                                                         |
| `replicaCount`                       | Number of Application nodes                                                                  | `2`                                                           |
| `serviceAccount.create`              | Specifies whether a ServiceAccount should be created                                         | `true`                                                        |
| `serviceAccount.annotations`         | Specifies annotations for ServiceAccount                                                     | `{}`                                                          |
| `serviceAccount.name`                | The name of the ServiceAccount to create                                                     | Generated using the fullname template                         |
| `podSecurityContext`                 | Pod security context                                                                         | `{}`                                                          |
| `securityContext`                    | Security context                                                                             | `{}`                                                          |
| `envVars`                            | Environment variables to inject into pod                                                     | `{}`                                                          |
| `service.type`                       | Kubernetes Service type                                                                      | `ClusterIP`                                                   |
| `service.port`                       | Kubernetes Service type                                                                      | `80`                                                          |
| `ingress.enabled`                    | Enable ingress controller resource                                                           | `false`                                                       |
| `ingress.htpasswdString`             | String with username/password pair in htpasswd format for basic auth                         | see `values.yaml`                                             |
| `ingress.hosts[0].host`              | Hostname to your Application installation                                                    | `fqdn-example.local`                                          |
| `ingress.hosts[0].paths`             | Paths within the url structure                                                               | `[]`                                                          |
| `ingress.tls`                        | Utilize TLS backend in ingress                                                               | `nil`                                                         |
| `ingress.tls[0].secretName`          | Secret with certificate/key for TLS                                                          | `nil`                                                         |
| `ingress.tls[0].hosts`               | Hostnames to your Application installation                                                   | `[fqdn-example.local]`                                        |
| `ingress.annotations`                | Annotations for ingress resource                                                             | `kubernetes.io/ingress.class: nginx`                          |
| `livenessProbe.initialDelaySeconds`  | Delay before liveness probe is initiated                                                     | `30`                                                          |
| `livenessProbe.periodSeconds`        | How often to perform the probe                                                               | `10`                                                          |
| `livenessProbe.timeoutSeconds`       | When the probe times out                                                                     | `5`                                                           |
| `livenessProbe.successThreshold`     | Minimum consecutive successes for the probe to be considered successful after having failed. | `1`                                                           |
| `livenessProbe.failureThreshold`     | Minimum consecutive failures for the probe to be considered failed after having succeeded.   | `6`                                                           |
| `readinessProbe.initialDelaySeconds` | Delay before readiness probe is initiated                                                    | `5`                                                           |
| `readinessProbe.periodSeconds`       | How often to perform the probe                                                               | `10`                                                          |
| `readinessProbe.timeoutSeconds`      | When the probe times out                                                                     | `5`                                                           |
| `readinessProbe.failureThreshold`    | Minimum consecutive failures for the probe to be considered failed after having succeeded.   | `6`                                                           |
| `readinessProbe.successThreshold`    | Minimum consecutive successes for the probe to be considered successful after having failed. | `1`                                                           |
| `resources`                          | CPU/Memory resource requests/limits                                                          | CPU: `100m`, Memory: `128Mi`                                  |
| `nodeSelector`                       | Node labels for pod assignment                                                               | `nil`                                                         |
| `tolerations`                        | Toleration labels for pod assignment                                                         | `nil`                                                         |
| `affinity`                           | Affinity for pod assignment                                                                  | `{}`                                                          |
| `serviceMonitor.enabled`             | if the ServiceMonitor resources should be deployed                                           | `false`                                                       |
| `serviceMonitor.port`                | the ServiceMonitor web endpoint port                                                         | `http`                                                        |
| `serviceMonitor.interval`            | the ServiceMonitor web endpoint path                                                         | `30s`                                                         |
| `serviceMonitor.additionalLabels`    | Additional labels to add to the ServiceMonitor. If empty, `release: prom` will be added      | `{}`                                                          |
| `prometheusRule.additionalLabels`    | labels for PrometheusRule, so that Prometheus can select it                                  | `{}`                                                          |
| `prometheusRule.groups`              | alerting rules for Prometheus                                                                | `[]`                                                          |
| `podDisruptionBudget`                | Pod disruption budget rules                                                                  | `{}`                                                          |
| `networkPolicy.enabled`              | Enable NetworkPolicy for deployment                                                          | `false`                                                       |
| `networkPolicy.namespaceSelector`    | Allowed namespaces to communicate in matchLabels format                                      | `infrastructure: true`                                        |
