export default {
 "answerable": 171,
 "configs": [
  {
   "chunking": "fixed",
   "retriever": "bm25",
   "rerank": true,
   "embedding": "bge-small",
   "recall": [
    0.7807017543859649,
    0.7221491228070175,
    0.8391812865497076
   ],
   "ms": 176.0
  },
  {
   "chunking": "fixed",
   "retriever": "bm25",
   "rerank": true,
   "embedding": "minilm",
   "recall": [
    0.7807017543859649,
    0.7221491228070175,
    0.8391812865497076
   ],
   "ms": 157.8
  },
  {
   "chunking": "fixed",
   "retriever": "bm25",
   "rerank": false,
   "embedding": "bge-small",
   "recall": [
    0.716374269005848,
    0.652046783625731,
    0.7807017543859649
   ],
   "ms": 50.9
  },
  {
   "chunking": "fixed",
   "retriever": "bm25",
   "rerank": false,
   "embedding": "minilm",
   "recall": [
    0.716374269005848,
    0.652046783625731,
    0.7807017543859649
   ],
   "ms": 53.1
  },
  {
   "chunking": "fixed",
   "retriever": "dense",
   "rerank": true,
   "embedding": "bge-small",
   "recall": [
    0.7631578947368421,
    0.7017543859649122,
    0.8245614035087719
   ],
   "ms": 176.1
  },
  {
   "chunking": "fixed",
   "retriever": "dense",
   "rerank": true,
   "embedding": "minilm",
   "recall": [
    0.7690058479532164,
    0.7076023391812866,
    0.8304093567251462
   ],
   "ms": 159.2
  },
  {
   "chunking": "fixed",
   "retriever": "dense",
   "rerank": false,
   "embedding": "bge-small",
   "recall": [
    0.6345029239766082,
    0.5614035087719298,
    0.7046783625730995
   ],
   "ms": 23.2
  },
  {
   "chunking": "fixed",
   "retriever": "dense",
   "rerank": false,
   "embedding": "minilm",
   "recall": [
    0.5818713450292398,
    0.5087719298245614,
    0.652046783625731
   ],
   "ms": 15.7
  },
  {
   "chunking": "fixed",
   "retriever": "hybrid",
   "rerank": true,
   "embedding": "bge-small",
   "recall": [
    0.783625730994152,
    0.7251461988304093,
    0.8421052631578947
   ],
   "ms": 222.3
  },
  {
   "chunking": "fixed",
   "retriever": "hybrid",
   "rerank": true,
   "embedding": "minilm",
   "recall": [
    0.7865497076023392,
    0.7280701754385965,
    0.8450292397660819
   ],
   "ms": 218.8
  },
  {
   "chunking": "fixed",
   "retriever": "hybrid",
   "rerank": false,
   "embedding": "bge-small",
   "recall": [
    0.716374269005848,
    0.652046783625731,
    0.783625730994152
   ],
   "ms": 80.2
  },
  {
   "chunking": "fixed",
   "retriever": "hybrid",
   "rerank": false,
   "embedding": "minilm",
   "recall": [
    0.7046783625730995,
    0.6374269005847953,
    0.7719298245614035
   ],
   "ms": 64.2
  },
  {
   "chunking": "semantic",
   "retriever": "bm25",
   "rerank": true,
   "embedding": "bge-small",
   "recall": [
    0.7602339181286549,
    0.6988304093567251,
    0.8216374269005848
   ],
   "ms": 240.4
  },
  {
   "chunking": "semantic",
   "retriever": "bm25",
   "rerank": true,
   "embedding": "minilm",
   "recall": [
    0.7602339181286549,
    0.6988304093567251,
    0.8216374269005848
   ],
   "ms": 241.8
  },
  {
   "chunking": "semantic",
   "retriever": "bm25",
   "rerank": false,
   "embedding": "bge-small",
   "recall": [
    0.7368421052631579,
    0.6695906432748538,
    0.8011695906432749
   ],
   "ms": 35.3
  },
  {
   "chunking": "semantic",
   "retriever": "bm25",
   "rerank": false,
   "embedding": "minilm",
   "recall": [
    0.7368421052631579,
    0.6695906432748538,
    0.8011695906432749
   ],
   "ms": 39.5
  },
  {
   "chunking": "semantic",
   "retriever": "dense",
   "rerank": true,
   "embedding": "bge-small",
   "recall": [
    0.7368421052631579,
    0.672514619883041,
    0.798318713450292
   ],
   "ms": 219.7
  },
  {
   "chunking": "semantic",
   "retriever": "dense",
   "rerank": true,
   "embedding": "minilm",
   "recall": [
    0.7426900584795322,
    0.6783625730994152,
    0.804093567251462
   ],
   "ms": 204.9
  },
  {
   "chunking": "semantic",
   "retriever": "dense",
   "rerank": false,
   "embedding": "bge-small",
   "recall": [
    0.695906432748538,
    0.6286549707602339,
    0.7631578947368421
   ],
   "ms": 22.8
  },
  {
   "chunking": "semantic",
   "retriever": "dense",
   "rerank": false,
   "embedding": "minilm",
   "recall": [
    0.6286549707602339,
    0.5555555555555556,
    0.695906432748538
   ],
   "ms": 15.3
  },
  {
   "chunking": "semantic",
   "retriever": "hybrid",
   "rerank": true,
   "embedding": "bge-small",
   "recall": [
    0.7690058479532164,
    0.7046783625730995,
    0.8304093567251462
   ],
   "ms": 276.2
  },
  {
   "chunking": "semantic",
   "retriever": "hybrid",
   "rerank": true,
   "embedding": "minilm",
   "recall": [
    0.7719298245614035,
    0.710453216374269,
    0.8333333333333334
   ],
   "ms": 242.9
  },
  {
   "chunking": "semantic",
   "retriever": "hybrid",
   "rerank": false,
   "embedding": "bge-small",
   "recall": [
    0.7748538011695907,
    0.713377192982456,
    0.8362573099415205
   ],
   "ms": 72.2
  },
  {
   "chunking": "semantic",
   "retriever": "hybrid",
   "rerank": false,
   "embedding": "minilm",
   "recall": [
    0.716374269005848,
    0.6461988304093568,
    0.7807017543859649
   ],
   "ms": 62.0
  }
 ],
 "heldout": [
  {
   "setup": "dense (baseline)",
   "main": 0.594,
   "heldout": [
    0.379,
    0.29,
    0.47
   ]
  },
  {
   "setup": "BM25",
   "main": 0.722,
   "heldout": [
    0.363,
    0.28,
    0.44
   ]
  },
  {
   "setup": "hybrid",
   "main": 0.713,
   "heldout": [
    0.444,
    0.35,
    0.53
   ]
  },
  {
   "setup": "hybrid + reranker (best.yaml)",
   "main": 0.792,
   "heldout": [
    0.54,
    0.45,
    0.63
   ]
  },
  {
   "setup": "hybrid + reranker, heading context",
   "main": 0.822,
   "heldout": [
    0.516,
    0.43,
    0.6
   ]
  },
  {
   "setup": "hybrid + reranker, section chunks",
   "main": 0.81,
   "heldout": [
    0.573,
    0.48,
    0.65
   ]
  },
  {
   "setup": "hybrid + reranker, section chunks and heading context",
   "main": 0.83,
   "heldout": [
    0.556,
    0.47,
    0.65
   ]
  }
 ],
 "misses": [
  {
   "question": "How do I check from a throwaway pod that a web service is reachable inside the cluster?",
   "answer": "Start a busybox pod with kubectl run and wget the service from it.",
   "page": "tasks/administer-cluster/declare-network-policy",
   "quote": "start a busybox container:\n\n```console\nkubectl run busybox --rm -ti --image=busybox -- /bin/sh",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "My manifests are spread over nested folders and kubectl apply only looks at the top one. How do I make it go deeper?",
   "answer": "Add --recursive or -R next to -f.",
   "page": "concepts/workloads/management",
   "quote": "Instead, specify the `--recursive` or `-R` command line argument along with the `--filename`/`-f` argument:",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "When every customer gets their own API server on a shared cluster, which parts does each of them typically get?",
   "answer": "An API server, a controller manager and an etcd data store.",
   "page": "concepts/security/multi-tenancy",
   "quote": "A virtual control plane typically consists of the Kubernetes API server, the controller manager,\nand the etcd data store.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "Which setting decides the group that owns files created on a mounted volume?",
   "answer": "fsGroup in the security context.",
   "page": "tasks/configure-pod-container/security-context",
   "quote": "The output shows that `testfile` has group ID 2000, which is the value of `fsGroup`.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "How does kubectl figure out that it is being run from inside a pod?",
   "answer": "It checks the KUBERNETES_SERVICE_HOST and PORT variables and a service account token file.",
   "page": "reference/kubectl",
   "quote": "It starts by checking for the `KUBERNETES_SERVICE_HOST` and `KUBERNETES_SERVICE_PORT` environment\nvariables and the existence of a service account token file",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "How can I print a running container's environment variables without opening an interactive session?",
   "answer": "kubectl exec <pod> -- env",
   "page": "tasks/debug/debug-application/get-shell-running-container",
   "quote": "kubectl exec shell-demo -- env",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "Are Kubernetes secrets kept in memory on Windows machines like they are on Linux?",
   "answer": "No, they're written in clear text to the node's local storage.",
   "page": "concepts/security/windows-security",
   "quote": "On Windows, data from Secrets are written out in clear text onto the node's local\nstorage",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "How do I list the backend addresses behind a service when traffic isn't getting through?",
   "answer": "kubectl get endpointslices -l kubernetes.io/service-name=<name>",
   "page": "tasks/debug/debug-application/debug-pods",
   "quote": "kubectl get endpointslices -l kubernetes.io/service-name=${SERVICE_NAME}",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "What could I use to forbid images tagged latest without running my own webhook?",
   "answer": "A ValidatingAdmissionPolicy with a CEL rule.",
   "page": "concepts/policy",
   "quote": "For example, a `ValidatingAdmissionPolicy` can be used to disallow use of the `latest` image tag.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "Who is supposed to publish ResourceSlices describing the GPUs available on nodes?",
   "answer": "The device owner, through a DRA driver.",
   "page": "concepts/resource-management/dynamic-resource-allocation",
   "quote": "Create ResourceSlices that provide Kubernetes with information about\n    nodes and resources.",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "Can I count on my postStart hook finishing before the app's main process begins?",
   "answer": "No, there is no such guarantee.",
   "page": "tasks/configure-pod-container/attach-handler-lifecycle-event",
   "quote": "There is no guarantee, however, that the postStart handler is called before\nthe Container's entrypoint is called.",
   "top10": "right page, wrong passage",
   "lost": "reranker"
  },
  {
   "question": "Why might zone-local traffic routing not kick in for a service with only a couple of pods?",
   "answer": "With fewer endpoints than zones, no hints are assigned.",
   "page": "concepts/services-networking/topology-aware-routing",
   "quote": "If there are less endpoints than zones\n   in a cluster, the controller will not assign any hints.",
   "top10": "right page, wrong passage",
   "lost": "reranker"
  },
  {
   "question": "Important-looking pods keep kicking others off my nodes by mistake. How do I stop that?",
   "answer": "Give those pods a lower priorityClassName or leave it empty.",
   "page": "concepts/scheduling-eviction/pod-priority-preemption",
   "quote": "To address the problem, you can change the `priorityClassName` for those Pods\nto use lower priority classes, or leave that field empty.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "How do I see the output of a setup container that keeps failing before my app starts?",
   "answer": "kubectl logs <pod> -c <init container>",
   "page": "tasks/debug/debug-application/debug-init-containers",
   "quote": "kubectl logs <pod-name> -c <init-container-2>",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "If I drop a new manifest into the kubelet's manifests folder, do I have to restart anything?",
   "answer": "No, the kubelet scans the directory periodically and starts the pod itself.",
   "page": "tasks/configure-pod-container/static-pod",
   "quote": "The running kubelet periodically scans the configured directory",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "What can I set so requests are rejected when my external authorization webhook is down?",
   "answer": "failurePolicy: Deny",
   "page": "reference/access-authn-authz/authorization",
   "quote": "#   - Deny: reject the request without consulting subsequent authorizers",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "Can I keep a kubectl patch in a file instead of typing it inline?",
   "answer": "Yes, with --patch-file.",
   "page": "tasks/manage-kubernetes-objects/update-api-object-kubectl-patch",
   "quote": "It can take the patch as a file or\ndirectly on the command line.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "How strict is kubectl about typos in field names if I don't pass any flag?",
   "answer": "It is strict: the default is --validate=true, which equals strict.",
   "page": "concepts/overview/working-with-objects",
   "quote": "The default validation setting for `kubectl` is `--validate=true`.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "If I configure cluster-wide pod security but leave a level unset, which level applies?",
   "answer": "privileged",
   "page": "tasks/configure-pod-container/enforce-standards-admission-controller",
   "quote": "# - \"privileged\" (default)",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "Does the autoscaler look at real CPU usage when deciding to pack pods onto fewer machines?",
   "answer": "No, only the pods' resource requests.",
   "page": "concepts/cluster-administration/node-autoscaling",
   "quote": "Consolidation, like provisioning, only considers Pod resource requests and not real resource usage\nwhen making decisions.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "I asked for three replicas but only two show up in a namespace with limits. Why?",
   "answer": "The namespace's pod quota was exceeded.",
   "page": "tasks/administer-cluster/manage-resources/quota-pod-namespace",
   "quote": "The output shows that even though the Deployment specifies three replicas, only two\nPods were created because of the quota you defined earlier:",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "In a highly available setup, how do several schedulers avoid all working at once?",
   "answer": "They use Leases for leader election; the others stand by.",
   "page": "concepts/architecture/leases",
   "quote": "Kubernetes also uses Leases to ensure only one instance of a component is running at any given time.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "If I deploy through the web dashboard without filling in CPU and memory, what limits do my pods get?",
   "answer": "None, they're unbounded.",
   "page": "tasks/access-application-cluster/web-ui-dashboard",
   "quote": "By default, Pods run with unbounded CPU and memory limits.",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "What happens to a group of pods that must start together when only some of them fit?",
   "answer": "None of them are scheduled; they wait in the unschedulable queue.",
   "page": "concepts/scheduling-eviction/gang-scheduling",
   "quote": "If it cannot find enough placements to satisfy the `minCount` requirement, none of the Pods are scheduled.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "How can I count pods that are deliberately held back from scheduling?",
   "answer": "The metric scheduler_pending_pods{queue=\"gated\"}.",
   "page": "concepts/scheduling-eviction/pod-scheduling-readiness",
   "quote": "You can use `scheduler_pending_pods{queue=\"gated\"}` to check the metric result.",
   "top10": "right page, wrong passage",
   "lost": "reranker"
  },
  {
   "question": "Upgrading a hand-built control plane: which component goes first?",
   "answer": "etcd, on all instances, then kube-apiserver.",
   "page": "tasks/administer-cluster/cluster-upgrade",
   "quote": "You should manually update the control plane following this sequence:\n\n- etcd (all instances)",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "How do I make one snapshot class the one used when none is named?",
   "answer": "Annotate it with snapshot.storage.kubernetes.io/is-default-class: \"true\".",
   "page": "concepts/storage/volume-snapshot-classes",
   "quote": "that don't request any particular class to bind to by adding the\n`snapshot.storage.kubernetes.io/is-default-class: \"true\"` annotation:",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "Where does kubectl look for its settings if I don't tell it?",
   "answer": "$HOME/.kube/config",
   "page": "concepts/configuration/organize-cluster-access-kubeconfig",
   "quote": "By default, `kubectl` looks for a file named `config` in the `$HOME/.kube` directory.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "Is an older kubectl OK with a newer cluster, and by how much?",
   "answer": "Yes, within one minor version either way.",
   "page": "concepts/overview/kubectl",
   "quote": "The `kubectl` tool supports a version skew of plus-or-minus one minor version relative to the cluster's\ncontrol plane.",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "What does running hostname inside a container return?",
   "answer": "The pod's name.",
   "page": "concepts/containers/container-environment",
   "quote": "The *hostname* of a Container is the name of the Pod in which the Container is running.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "How can I have my own service translate custom objects between API versions?",
   "answer": "Set the CRD's conversion strategy to Webhook and point it at your service.",
   "page": "tasks/extend-kubernetes/custom-resources/custom-resource-definition-versioning",
   "quote": "# the Webhook strategy instructs the API server to call an external webhook for any conversion between custom resources.\n    strategy: Webhook\n    # webhook is required",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "How do I wait on the command line until all my secrets have been rewritten with the new encryption key?",
   "answer": "kubectl wait for the StorageVersionMigration's Succeeded condition.",
   "page": "tasks/manage-kubernetes-objects/storage-version-migration",
   "quote": "kubectl wait --for=condition=Succeeded storageversionmigration.storagemigration.k8s.io/secrets-migration",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "Does Kubernetes check free disk space on nodes for CSI ephemeral volumes when placing a pod?",
   "answer": "No, storage capacity isn't considered for them.",
   "page": "concepts/storage/storage-capacity",
   "quote": "scheduling always happens without considering storage capacity.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "Why won't my database set shrink while one of its replicas is broken?",
   "answer": "A StatefulSet can't scale down while any of its pods is unhealthy.",
   "page": "tasks/run-application/scale-stateful-set",
   "quote": "You cannot scale down a StatefulSet when any of the stateful Pods it manages is\nunhealthy.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "Which group does the super-admin kubeconfig belong to?",
   "answer": "system:masters",
   "page": "setup/best-practices/certificates",
   "quote": "| super-admin.conf        | default-super-admin        | kubernetes-super-admin              | system:masters         |",
   "top10": "right page, wrong passage",
   "lost": "reranker"
  },
  {
   "question": "Which field on a child object records its parent?",
   "answer": "metadata.ownerReferences",
   "page": "concepts/overview/working-with-objects/owners-dependents",
   "quote": "Dependent objects have a `metadata.ownerReferences` field that references their\nowner object.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "What common name must the serving certificate of my add-on API server have?",
   "answer": "The Kube DNS name, <service>.<namespace>.svc.",
   "page": "tasks/extend-kubernetes/setup-extension-api-server",
   "quote": "It should also have a CN of the Kube DNS name.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "If two controller managers grab the leader lease at the same moment, how is a tie prevented?",
   "answer": "Optimistic concurrency on resourceVersion lets only one update succeed.",
   "page": "concepts/cluster-administration/coordinated-leader-election",
   "quote": "only one update succeeds due to version mismatch on concurrent attempts.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "What URL path do the original, unnamed API resources live under?",
   "answer": "/api/v1",
   "page": "reference/using-api",
   "quote": "group is found at REST path `/api/v1`.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "How do I wipe the field ownership records from an object?",
   "answer": "Overwrite managedFields with a list holding one empty entry.",
   "page": "reference/using-api/server-side-apply",
   "quote": "This can be done by overwriting the `managedFields` field\nwith an empty entry.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "What's the short form for listing things across every namespace?",
   "answer": "kubectl -A",
   "page": "reference/kubectl/quick-reference",
   "quote": "Appending `--all-namespaces` happens frequently enough that you should be aware of the shorthand for `--all-namespaces`:\n\n```kubectl -A```",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "Will Kubernetes build my app from source for me?",
   "answer": "No.",
   "page": "concepts/overview",
   "quote": "Does not deploy source code and does not build your application.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "What does kubectl do about unknown fields when the API server is too old to check them?",
   "answer": "It falls back to client-side validation.",
   "page": "reference/using-api/api-concepts",
   "quote": "it will fall back to using client-side validation.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "How could dev and ops teams share one cluster without stepping on each other?",
   "answer": "Split it into development and production namespaces.",
   "page": "tutorials/cluster-management/namespaces-walkthrough",
   "quote": "One pattern this organization could follow is to partition the Kubernetes cluster into two namespaces: `development` and `production`.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "I run an agent only on machines with fast disks. What happens when I label one more machine?",
   "answer": "The DaemonSet controller starts a daemon pod on it automatically.",
   "page": "tasks/manage-daemon/pods-some-nodes",
   "quote": "Labelling the node automatically triggers the control plane (specifically, the DaemonSet controller)\nto run a new daemon pod on that node.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "Two kubectl plugins on my machine share a name. Which one runs?",
   "answer": "The one that comes first in PATH.",
   "page": "tasks/extend-kubectl/kubectl-plugins",
   "quote": "the executable that appears first in your `PATH`, `/usr/local/bin/plugins/kubectl-foo`, will always be found and executed first by the `kubectl` plugin mechanism.",
   "top10": "right page, wrong passage",
   "lost": "reranker"
  },
  {
   "question": "Which cAdvisor metric shows that a container is stalling on memory?",
   "answer": "container_pressure_memory_waiting_seconds_total",
   "page": "reference/instrumentation/understand-psi-metrics",
   "quote": "Query the `/metrics/cadvisor` endpoint to see the `container_pressure_memory_waiting_seconds_total` metric.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "How can I shrink my workloads at night automatically?",
   "answer": "Use KEDA with its Cron scaler.",
   "page": "concepts/workloads/autoscaling",
   "quote": "The `Cron` scaler allows you to define schedules (and time zones) for scaling your workloads in or out.",
   "top10": "right page, wrong passage",
   "lost": "reranker"
  },
  {
   "question": "When I delete a parent in the foreground, what disappears first, the parent or its children?",
   "answer": "The children, then the owner.",
   "page": "concepts/architecture/garbage-collection",
   "quote": "After deleting all the dependent objects it knows about,\nthe controller deletes the owner object.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  },
  {
   "question": "How can I find out afterwards who did what in my cluster?",
   "answer": "With audit logging.",
   "page": "concepts/security",
   "quote": "Kubernetes audit logging provides a\nsecurity-relevant, chronological set of records documenting the sequence of actions\nin a cluster.",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "How do I call the cluster's REST API with curl and a token instead of the proxy?",
   "answer": "Send the service account token in an Authorization: Bearer header.",
   "page": "tasks/administer-cluster/access-cluster-api",
   "quote": "curl -X GET $APISERVER/api --header \"Authorization: Bearer $TOKEN\" --insecure",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "If I set two rules for spreading pods, one by node and one by zone, do both have to hold?",
   "answer": "Yes, a node has to satisfy all of them.",
   "page": "concepts/scheduling-eviction/topology-spread-constraints",
   "quote": "The scheduler only considers options that satisfy all\ndefined constraints",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "What is the difference in outcome when a liveness check fails versus a readiness check?",
   "answer": "Liveness failure restarts the container; readiness failure only stops traffic.",
   "page": "tasks/configure-pod-container/configure-liveness-readiness-startup-probes",
   "quote": "If the readiness probe\nfails, the pod will be marked unready and will not receive traffic from any\nservices.",
   "top10": "ranked 6 to 10",
   "lost": "reranker"
  },
  {
   "question": "What do two dots mean in a kubectl output path expression?",
   "answer": "Recursive descent.",
   "page": "reference/kubectl/jsonpath",
   "quote": "| recursive descent            | `{..name}`",
   "top10": "right page not in top 10",
   "lost": "first search"
  },
  {
   "question": "When an external signer is used, what's the smallest allowed value for its maximum token lifetime?",
   "answer": "600 seconds.",
   "page": "reference/access-authn-authz/service-accounts-admin",
   "quote": "`max_token_expiration_seconds` must be at least 600s.",
   "top10": "right page, wrong passage",
   "lost": "reranker"
  },
  {
   "question": "How does a setup container hand a downloaded file to the main web server?",
   "answer": "Through a volume that both containers mount.",
   "page": "tasks/configure-pod-container/configure-pod-initialization",
   "quote": "you can see that the Pod has a Volume that the init\ncontainer and the application container share.",
   "top10": "right page not in top 10",
   "lost": "reranker"
  },
  {
   "question": "Which validation tag stops a number from ever going down?",
   "answer": "+k8s:monotonic",
   "page": "reference/using-api/declarative-validation",
   "quote": "Ensures that a numeric field's value never decreases on update.",
   "top10": "right page, wrong passage",
   "lost": "first search"
  }
 ]
};
