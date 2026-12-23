# What the best setup misses on the held-out questions

- **29 of the 57 misses never reach the reranker.** The evidence isn't among the 50
  candidates left after fusing BM25 and embeddings, so a better reranker alone can't recover them.
- **The other 28 are found, then ranked too low.** 13 of those sit at ranks 6 to 10.
- **In 31 of the 57, the right page is in the top 10,** but its evidence passage isn't in the top 5.
- **Some misses are strict labels.** For c0038 (webhook down) and c0028 (postStart hook) a returned
  passage on another page also answers the question. Only these two were confirmed; how common
  it is wasn't measured.

This is a description only. Nothing was tuned on these questions, and they should stay out of tuning.

57 of 124 questions have no evidence in the top 5.

| what the top 10 shows | lost in first search | lost in reranker |
|---|---|---|
| ranked 6 to 10 | 0 | 13 |
| right page, wrong passage | 11 | 7 |
| right page not in top 10 | 18 | 8 |

| qid | type | top 10 | lost in | question |
|---|---|---|---|---|
| c0004 | procedural | right page not in top 10 | first search | How do I check from a throwaway pod that a web service is reachable inside the cluster? |
| c0005 | procedural | right page, wrong passage | first search | My manifests are spread over nested folders and kubectl apply only looks at the top one. How do I make it go deeper? |
| c0009 | conceptual | right page, wrong passage | first search | When every customer gets their own API server on a shared cluster, which parts does each of them typically get? |
| c0010 | conceptual | right page, wrong passage | first search | Which setting decides the group that owns files created on a mounted volume? |
| c0011 | conceptual | right page not in top 10 | first search | How does kubectl figure out that it is being run from inside a pod? |
| c0013 | procedural | right page not in top 10 | reranker | How can I print a running container's environment variables without opening an interactive session? |
| c0014 | conceptual | right page not in top 10 | reranker | Are Kubernetes secrets kept in memory on Windows machines like they are on Linux? |
| c0019 | procedural | right page not in top 10 | first search | How do I list the backend addresses behind a service when traffic isn't getting through? |
| c0023 | conceptual | right page not in top 10 | first search | What could I use to forbid images tagged latest without running my own webhook? |
| c0026 | conceptual | right page not in top 10 | reranker | Who is supposed to publish ResourceSlices describing the GPUs available on nodes? |
| c0028 | conceptual | right page, wrong passage | reranker | Can I count on my postStart hook finishing before the app's main process begins? |
| c0029 | conceptual | right page, wrong passage | reranker | Why might zone-local traffic routing not kick in for a service with only a couple of pods? |
| c0030 | procedural | right page not in top 10 | first search | Important-looking pods keep kicking others off my nodes by mistake. How do I stop that? |
| c0033 | procedural | right page not in top 10 | reranker | How do I see the output of a setup container that keeps failing before my app starts? |
| c0035 | conceptual | right page, wrong passage | first search | If I drop a new manifest into the kubelet's manifests folder, do I have to restart anything? |
| c0038 | factoid | right page not in top 10 | reranker | What can I set so requests are rejected when my external authorization webhook is down? |
| c0040 | procedural | ranked 6 to 10 | reranker | Can I keep a kubectl patch in a file instead of typing it inline? |
| c0042 | factoid | right page not in top 10 | first search | How strict is kubectl about typos in field names if I don't pass any flag? |
| c0043 | factoid | right page, wrong passage | first search | If I configure cluster-wide pod security but leave a level unset, which level applies? |
| c0044 | conceptual | ranked 6 to 10 | reranker | Does the autoscaler look at real CPU usage when deciding to pack pods onto fewer machines? |
| c0045 | conceptual | ranked 6 to 10 | reranker | I asked for three replicas but only two show up in a namespace with limits. Why? |
| c0048 | conceptual | right page not in top 10 | first search | In a highly available setup, how do several schedulers avoid all working at once? |
| c0049 | factoid | right page not in top 10 | reranker | If I deploy through the web dashboard without filling in CPU and memory, what limits do my pods get? |
| c0050 | conceptual | right page, wrong passage | first search | What happens to a group of pods that must start together when only some of them fit? |
| c0052 | factoid | right page, wrong passage | reranker | How can I count pods that are deliberately held back from scheduling? |
| c0056 | procedural | right page not in top 10 | first search | Upgrading a hand-built control plane: which component goes first? |
| c0062 | procedural | ranked 6 to 10 | reranker | How do I make one snapshot class the one used when none is named? |
| c0067 | factoid | right page not in top 10 | first search | Where does kubectl look for its settings if I don't tell it? |
| c0068 | factoid | right page not in top 10 | reranker | Is an older kubectl OK with a newer cluster, and by how much? |
| c0072 | factoid | ranked 6 to 10 | reranker | What does running hostname inside a container return? |
| c0073 | conceptual | ranked 6 to 10 | reranker | How can I have my own service translate custom objects between API versions? |
| c0075 | procedural | right page not in top 10 | first search | How do I wait on the command line until all my secrets have been rewritten with the new encryption key? |
| c0077 | conceptual | ranked 6 to 10 | reranker | Does Kubernetes check free disk space on nodes for CSI ephemeral volumes when placing a pod? |
| c0079 | conceptual | right page not in top 10 | first search | Why won't my database set shrink while one of its replicas is broken? |
| c0082 | factoid | right page, wrong passage | reranker | Which group does the super-admin kubeconfig belong to? |
| c0084 | factoid | right page not in top 10 | first search | Which field on a child object records its parent? |
| c0086 | procedural | right page not in top 10 | first search | What common name must the serving certificate of my add-on API server have? |
| c0087 | conceptual | ranked 6 to 10 | reranker | If two controller managers grab the leader lease at the same moment, how is a tie prevented? |
| c0090 | factoid | right page not in top 10 | first search | What URL path do the original, unnamed API resources live under? |
| c0091 | procedural | right page, wrong passage | first search | How do I wipe the field ownership records from an object? |
| c0092 | procedural | right page not in top 10 | first search | What's the short form for listing things across every namespace? |
| c0094 | factoid | right page, wrong passage | first search | Will Kubernetes build my app from source for me? |
| c0097 | conceptual | right page, wrong passage | first search | What does kubectl do about unknown fields when the API server is too old to check them? |
| c0100 | conceptual | ranked 6 to 10 | reranker | How could dev and ops teams share one cluster without stepping on each other? |
| c0101 | procedural | right page not in top 10 | first search | I run an agent only on machines with fast disks. What happens when I label one more machine? |
| c0103 | conceptual | right page, wrong passage | reranker | Two kubectl plugins on my machine share a name. Which one runs? |
| c0104 | procedural | ranked 6 to 10 | reranker | Which cAdvisor metric shows that a container is stalling on memory? |
| c0105 | procedural | right page, wrong passage | reranker | How can I shrink my workloads at night automatically? |
| c0106 | conceptual | right page, wrong passage | first search | When I delete a parent in the foreground, what disappears first, the parent or its children? |
| c0108 | conceptual | right page not in top 10 | first search | How can I find out afterwards who did what in my cluster? |
| c0111 | procedural | ranked 6 to 10 | reranker | How do I call the cluster's REST API with curl and a token instead of the proxy? |
| c0113 | conceptual | ranked 6 to 10 | reranker | If I set two rules for spreading pods, one by node and one by zone, do both have to hold? |
| c0115 | comparison | ranked 6 to 10 | reranker | What is the difference in outcome when a liveness check fails versus a readiness check? |
| c0116 | factoid | right page not in top 10 | first search | What do two dots mean in a kubectl output path expression? |
| c0120 | factoid | right page, wrong passage | reranker | When an external signer is used, what's the smallest allowed value for its maximum token lifetime? |
| c0121 | conceptual | right page not in top 10 | reranker | How does a setup container hand a downloaded file to the main web server? |
| c0123 | factoid | right page, wrong passage | first search | Which validation tag stops a number from ever going down? |
