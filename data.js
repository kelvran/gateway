window.BENCHMARK_DATA = {
  "lastUpdate": 1798887887145,
  "repoUrl": "https://github.com/kelvran/gateway",
  "entries": {
    "kelvran-gateway (hosted-runner trend)": [
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "82027a9c0a77f6ac2ac1c5fc0080aac701ac7355",
          "message": "feat(gateway): benchmark harness, methodology page and nightly trend\n\nPlan item 5 of the 2026-10-08 discoverability round. Kelvran had no\nmeasurement of its own overhead and no methodology to publish one under.\n\ngateway/cmd/kelvran-bench: `run` drives open-loop Poisson load (seeded\nexponential gaps, so a slow gateway cannot hide queueing by slowing the\nload) through a gateway and records per request the status, the total\nlatency, the X-Kelvran-Overhead-Duration-Ms header, and for streams the\ntime to first content frame and every inter-chunk gap; nearest-rank\npercentiles, error rate (a stream that ends in an error frame or without\n[DONE] is an error), sent and completed rates, a schedule-lateness\nsummary (the coordinated-omission check), a cache-hit ratio derived from\ncompletion ids (replays keep the stored id; warm-up fills count as hits),\noptional RSS sampling of the gateway's pid before, during and after; output as results.json, github-action-benchmark\ncustomSmallerIsBetter JSON and a markdown table. `upstream` serves the\ndeterministic OpenAI-shaped mock provider (latency, chunk count and\ncadence, token counts) the gateway is pointed at. Seven presets: S1a/S1b\noverhead against a 0 ms and a 200 ms upstream, S2 streaming, S3 cache\nhits with Zipf repeats, S4 two replicas on Redis, S5 memory soak, S6\nsaturation sweep. Core in internal/bench and internal/benchupstream, both\nstdlib-only leaves, tested (schedule statistics, percentiles, SSE\ntiming, runner against the mock, report format, presets, prompt\nuniqueness across runs, warm-up-aware hit ratio, failed-stream\naccounting, PII-safe prompt suffix). Every prompt carries a letters-only\nrun nonce: the S6 sweep runs several Runs against one gateway, and a\ndigit nonce read as a phone number to the default guardrail policy.\n\nscripts/bench-ci.sh (make bench / make bench-ci) runs it end to end on\none host: builds both binaries, starts the mock and one gateway per\nscenario with a generated config and a random virtual key kept in a\n0600 file, loopback only, Redis only for S4, refuses busy ports, stops\neverything with SIGTERM; BENCH_BASELINE=1 adds a leg straight at the\nmock so every gateway number has its floor beside it. .github/workflows/bench-nightly.yml runs S1a-S4 nightly on a\nhosted runner (Redis service pinned by digest, every action pinned by\nSHA) as a regression trend: artifact, job summary, history on the\nbench-data branch via github-action-benchmark, a logged alert at 150 %\nof the previous value, never a failing job.\n\ndocs/operations/BENCHMARKS.md states the method, the scenarios, how to\nread the numbers, the methodology block any published number must carry,\nand records the first laptop run as a trend only (the gateway's own time\non a buffered request under 1 ms at the median and 2-4 ms at p99 whether\nthe upstream answers in 0 or 200 ms; about 1 ms added to a stream's time\nto first token at the median against the baseline leg, 1.6 ms to its\ninter-chunk p99; 95 % cache hits at 0.5 ms median; a 5-second S6 sweep\nput this laptop's knee between 500 and 1000 rps, inside the gateway). There are no published performance numbers: those\nawait the dedicated instance (gate G21). docs/rfcs/2026-10-08-gateway-\nstreaming-overhead-measurement.md proposes how to attribute the gateway's\nshare of a streamed response (gate G20).\n\nVerification: go build/vet, go test -race on the module (40 packages),\ngolangci-lint, go-arch-lint, shellcheck, actionlint; the recipe run end\nto end on this machine three times (results in\ndocs/operations/benchmarks/2026-10-08-dev-laptop/). Two adversarial\nreviews (four lenses, three refuters per finding), the second over the\nfirst's repairs: see docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-08T14:18:47Z",
          "url": "https://github.com/kelvran/gateway/commit/82027a9c0a77f6ac2ac1c5fc0080aac701ac7355"
        },
        "date": 1791469776912,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.16835,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.58294,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.431059,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.787575,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.971237,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.998913,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.881828,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.945037,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.923254,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.80166,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.91895,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.46925,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.298123,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.55159,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.544861,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.174813,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.948226,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.581196,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "c451705795809f064b94eeaa72c245ee37b74ac3",
          "message": "feat(telemetry): kelvran.fallback.rescued counter, fallback outcome on the duration histogram, hops on the span\n\nPlan item 13b (docs/rfcs/2026-10-09-gateway-fallback-rescued-and-prometheus-pull.md).\nA fallback was visible only as a per-hop span event, three decision-event\nfields and the anomaly detector's warning; nothing aggregated how often the\nchain saved a request.\n\nfallbackInfo gains class (the first failure's classifyFallbackError) and\nhops, counted by the call closure the chain sites already pass so the\nchain's signature is untouched. finalize records kelvran.fallback.rescued\n{virtual_key.id, fallback.from, deployment.name, fallback.hop.error_class}\nunder the same gate it uses for pricing (err == nil || billable), puts\nkelvran.fallback.outcome (none / rescued / exhausted) on\ngen_ai.client.operation.duration only (its own attribute slice: the shared\nattrs feeds eight instruments), and sets kelvran.fallback.hops on the span.\n\nFixed on the way: runMissPath dropped its fallback record on the error\nbranch, so an exhausted buffered chain or a rescued-then-guardrail-blocked\nrequest read as \"no fallback\". The closure now assigns the named return;\na failed buffered request's decision event therefore carries its fallback\nfields (streaming always did) and the anomaly detector observes those too.\nCoalesced followers of a rescued leader count as rescued, as their decision\nevent always said.\n\nTwelve tests, written red first or added from review; full -race run clean;\nlint and arch-lint clean. Live on real Bedrock through a scratch gateway:\n3 of 12 extractor requests landed on the broken twin and were rescued, with\ncounter, histogram and decision events agreeing. Two Grafana panels, the\ntelemetry and reference tables, FAILURE-MODES U1 and the changelog updated.\nThree-lens review with two refuters per finding (18 confirmed, no code\ndefect) and a fresh reviewer over the repairs (none).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-09T10:41:02Z",
          "url": "https://github.com/kelvran/gateway/commit/c451705795809f064b94eeaa72c245ee37b74ac3"
        },
        "date": 1791544055942,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.504564,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.886591,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.604871,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.874131,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.851929,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.757086,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 567.130608,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 572.764211,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 575.479835,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.916058,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.076017,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.554307,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.363438,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.617999,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.594653,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.335704,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.982267,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.390541,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "c8f1d5b5044792ec82f795f9618da2e321fa9e6c",
          "message": "docs(deploy): the Kustomize how-to names the v0.18.0 pin\n\nThe re-pin commit 9aab55e9 moved deploy/k8s/base/deployment.yaml to the\ngateway/v0.18.0 index digest and updated README.md and the upgrade\nhow-to, but missed the Kustomize how-to's own sentence describing the pin.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-10T10:21:20Z",
          "url": "https://github.com/kelvran/gateway/commit/c8f1d5b5044792ec82f795f9618da2e321fa9e6c"
        },
        "date": 1791627863935,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 0.814352,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.811341,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.812283,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.324572,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.06807,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 202.668788,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.222082,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.444955,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.205094,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.878687,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.201915,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.392748,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.207269,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.534182,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.43423,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.57766,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.108128,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.002353,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "6dc2589537dabb38f659ee692db33f86b6b1cf18",
          "message": "fix(gateway): request faults decided before upstream are invalid requests, not upstream errors\n\nThe 400s system_parts_unsupported, lossy_ingress_rejected and\ninvalid_prompt_reference (all four causes) are decided before any\nupstream call, so plan gate G16's rule applies: no Retry-After, no bump of the key's\nretry backoff, and OUTCOME_INVALID_REQUEST in the decision event. Their\nsix sentinels fell through outcomeFor's default to OUTCOME_UPSTREAM_ERROR\n(two postdated G16: fix(system-parts) 3de8cbd8 and slice S9b; the four\nprompt-reference ones predate it, found by the go review), so a\nclient that honoured the header waited a second for nothing, the key's\nnext real rejection started from a longer backoff, and telemetry counted\nan upstream error for a call that never left the gateway. Found by item\n14's design review against the route inventory.\n\n- dataplane.go: outcomeFor's G16 case gains errors.Is(err,\n  adapter.ErrSystemPartsUnsupported), isLossyIngressRejected(err) -- a\n  new errors.As helper for the pointer-typed lossy sentinel -- and the\n  four prompt-reference sentinels.\n- Tests first (red on the unmodified tree): six rows in\n  TestOutcomeForClassifiesEverySentinelError, six errors in\n  TestRetryStormEligibilityExcludesRequestFaults, Retry-After-absent\n  assertions in the system-parts and lossy integration tests and a new\n  prompt_id-with-messages integration test; the lossy test also pins the\n  logged OUTCOME_INVALID_REQUEST and the absence of OUTCOME_UPSTREAM_ERROR.\n  Five compiling overlay mutants (drop either new condition, drop the four\n  prompt conditions, helper returns false, helper matches the wrong type)\n  are each caught.\n- docs/reference/error-codes.md and data-plane-api.md: the Retry-After\n  tables name the three codes as never carrying it; FAILURE-MODES.md's\n  sentence on the local errors that still do is corrected (it named\n  model_not_allowed and the embeddings error, which never did); data-plane-api.md's Routes\n  row also stops saying chat-only (it is set on /v1/messages and on\n  count_tokens' 429 since gateway/v0.19.0) and its Not-eligible row gains\n  the three G16 codes it had missed.\n- docs/how-to/clients/openai-python.md, docs/reference/compatibility.md,\n  docs/how-to/troubleshooting.md: one Retry-After sentence each that said\n  invalid_prompt_reference carries it or that the header is chat-only.\n- gateway/changelog/unreleased.md: Fixed entry.\n\nVerification: go build/vet, golangci-lint, go-arch-lint, go test ./...\n-race (green except the Docker-container tests, whose Redis and mock\nupstream containers colima could not start -- a local content-store I/O\nerror, unrelated; CI runs them); three read-only reviewers (go FIX FIRST\n-> repaired, security PASS, docs FIX FIRST -> repaired) and fresh re-reads\nof every repair.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T10:14:11Z",
          "url": "https://github.com/kelvran/gateway/commit/6dc2589537dabb38f659ee692db33f86b6b1cf18"
        },
        "date": 1791714771596,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.694025,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.918743,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 8.248466,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.006157,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.080725,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.983851,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 567.874486,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 573.136906,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 575.392099,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.07968,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.864911,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.609552,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.380781,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.650019,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.656177,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.450645,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.364379,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.973818,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "696dd69cc8172772c8db67dec2eae10e88dba220",
          "message": "feat(streaming): OpenAI-shaped tool-call deltas beside the flat members, positions on the wire\n\nStreamed tool-call deltas on POST /v1/chat/completions now carry\nOpenAI's ChatCompletionMessageToolCallChunk members -- `type`\n(\"function\", on the fragment that introduces the call, beside `id`)\nand `function.{name,arguments}` -- beside Kelvran's flat `name` and\n`arguments_json`, which are deprecated (DEPRECATED.md, first row;\nremoval no earlier than gateway/v0.22.0 and 90 days after v0.20.0\nships). `function` is present on every fragment with `arguments`\nalways a string, as in OpenAI's own stream. The Go struct stays flat\nfor the eight producers; the wire shape is a MarshalJSON/UnmarshalJSON\npair, adapter.ToolCall's device; reads accept flat, nested or both.\n\nOn anthropic and bedrock deployments the decoders number tool deltas\nby the provider's content-block index, so with a thinking or text\nblock first the first call streamed as index 1; openai-python's\nstream helper raised IndexError and openai-go's accumulator padded a\nphantom empty call (probed). streaming.Writer -- the only OpenAI SSE\nsink -- now renumbers per stream and per choice to positions by first\nappearance, on a copy; internal chunks keep the provider index, which\nthe cache accumulator's reasoning Sequence rebuild and the Anthropic\nmessages encoder rely on. openai upstreams and cache replays already\ncarry positions, so the mapping is the identity there.\n\nWhy both shapes: the SSE body has been public surface since the\npolicy took effect, and section 3 allows a minor to break it only\nwith a deprecation window where the old surface can live on -- it\ncan, by emitting both. Freezing the flat shape would have carried the\nbuffered/streamed asymmetry into 1.0 with the official SDKs' stream\naccumulators broken.\n\nContract: the ToolCallDelta schema gains `type`, a required `function`\n(with required `arguments`) and `deprecated: true` on the flat members; the mirror\ntest checks the type by a marshalled sample. Compat: the openai-go\naccumulator and the openai-python stream helper each reassemble a\nstreamed tool call through the gateway; the conformance probe\nvalidates every frame of a streamed tool turn.\n\nProof: reds recorded for the shape, the mirror and the renumbering;\n9/9 overlay mutants caught; whole non-Docker suite with -race, lint,\narch-lint green; compat suite green; live on real Bedrock the official\nopenai-python 3.28.0 helper returned get_weather({\"city\":\"Boston\"})\nwith a text block first and wire index 0 -- the first live run had\nfailed on Bedrock's index-only fragment, which is what made `function`\nunconditional.\n\nOwner decisions 2026-10-12: brainstorm item (j) first question, the\nwire-only renumbering, and the design approvals. Docs: data-plane\nreference, compatibility, streaming how-to, six client pages, the\nBifrost comparison, DEPRECATED.md, VERSIONING section 5, changelog\n(Added, Deprecated, Fixed), DECISIONS.md, LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T10:28:44Z",
          "url": "https://github.com/kelvran/gateway/commit/696dd69cc8172772c8db67dec2eae10e88dba220"
        },
        "date": 1791804922086,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.266895,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.255011,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.203539,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.852268,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.695106,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.586266,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 566.928154,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 572.282226,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 575.499122,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.785616,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.571476,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.561201,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.362922,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.545439,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.478903,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.637857,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.282834,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.69586,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "9269dec85f962dd8a0dd18ce0fcedaf1ee81235f",
          "message": "feat(costaccounting): price the members Anthropic bills beyond flat tokens\n\nBrainstorm item (i), approved by the owner 2026-10-13 as \"accounting first, a\npolicy knob only on a trigger\". The gateway priced every request from tokens x\nmodel; Anthropic bills three response-reported members differently: cache\nwrites with a 1-hour TTL (2x base input against 1.25x for 5-minute writes),\nserver-side web searches ($10 per 1,000) and inference_geo \"us\" (1.1x on every\ntoken category). The item's recorded premise -- that forward_known betas change\nBedrock billing -- was wrong: the four forwarded betas are token-billed. Bedrock's\nreal gap is cachePoint.ttl \"1h\", whose 2x price Converse's usage never splits out.\n\nWhat changes:\n- adapter.Usage gains CacheCreation1hTokens, WebSearchRequests, InferenceGeo and\n  ServiceTier as internal json:\"-\" fields; the anthropic adapter parses\n  usage.cache_creation, usage.server_tool_use, usage.inference_geo and\n  usage.service_tier, buffered and streamed (anthropic-sdk-go v1.80.0 shape).\n- price_table.<model> accepts cache_creation_1h_per_token, web_search_per_request\n  and us_inference_multiplier; Calculate splits writes into the 5m and 1h slices\n  (1h clamped to [0, writes]), scales token cost by the multiplier on \"us\" and\n  adds the search fee unscaled. Negative rates, a multiplier below 1 and a 1h\n  rate below the 5-minute rate it falls back from are load errors. An absent key\n  keeps the earlier behaviour for that member: no hard-coded ratio, the same\n  choice as the 2026-09-10 cache-rate fallback.\n- dataplane.finalize settles the 1h slice once: on a bedrock deployment a\n  request that carried a 1h breakpoint on a model the adapter forwards the ttl\n  for prices every write at the 1h rate (bedrock.ModelSupportsCacheTTL, now\n  exported; adapter.HasOneHourCacheBreakpoint); the inference is confined to\n  bedrock and pinned by a test.\n- Four kelvran.usage.* span attributes, the two upstream strings bounded before\n  the span; kelvran init renders the 1h rate (2x base on every Anthropic row).\n- Docs: config reference, budgets how-to, THREAT_MODEL residual (1) narrowed,\n  metrics reference, RFC 2026-09-10 addendum, RFC-1 S11a resolution, data-plane\n  and CLI references, example config, changelog, DECISIONS, LOGS.\n\nVerification: red tests first in eight packages; 19 overlay mutants all caught;\nwhole non-Docker suite -race, compat suite, golangci-lint and go-arch-lint\ngreen; a live proof against a mock Anthropic Messages upstream moved the logged\ncost from 0.00785 to 0.04111 (buffered) and 0.00465 to 0.025511 (streamed) once\nthe keys were set, with the internal members absent from the client body.\nReviews: Go SHIP, docs SHIP, security FIX_FIRST on one MED (the loader floor\nabove), repaired and re-read SHIP by a fresh reviewer.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T22:04:15Z",
          "url": "https://github.com/kelvran/gateway/commit/9269dec85f962dd8a0dd18ce0fcedaf1ee81235f"
        },
        "date": 1791890609523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.456738,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.649934,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.909043,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.952276,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.924729,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.693772,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.776588,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.492415,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.984845,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.075899,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.404067,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.605536,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.373694,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.599414,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.715285,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.653755,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.476342,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.054436,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "739b11df4285bc7206911fac4582efcf4dac8e2a",
          "message": "fix(gateway): gate Claude 5.x fixed sampling, prefill, thinking disabled and forced tool_choice before the call\n\nRound-5 research 2026-10-14, Tier A item 2; closes the 2026-10-08 live\nverification's F5. The Claude 5.x models answer 400 to request shapes the\n4.x generation accepted, and every one reached Kelvran's clients as a 502\nupstream_error. One provider-agnostic table in adapter/capabilities.go now\ndecides each shape per family, matched at a family boundary so\nclaude-sonnet-5 never admits claude-sonnet-5-5:\n\n- Fixed sampling (Sonnet 5, Sonnet 5.5, Haiku 5.5, Fable 5.1 proven on\n  Bedrock; Mythos 5.1 by release note): a temperature other than 1, a top_p\n  other than 0.99, top_p beside temperature 1, and any top_k are left off\n  the wire by the anthropic and bedrock adapters and logged by the dataplane\n  on the existing request_field_dropped line (field, value, reason).\n  Dropping beats relaying the 400: a fallback chain or alias can land a\n  request on a generation the client did not pick, and the request then\n  runs at the model's only sampling anyway. Opus 5.5 is deliberately not\n  gated (unprobeable on the verifying account, undocumented).\n- Assistant prefill (Sonnet 4.6, Sonnet 5, Sonnet 5.5, Haiku 5.5, Fable 5.1\n  proven; Mythos 5.1 by release note) cannot be dropped without changing the\n  request, so it is a routing property (capabilityOKForRequest's fourth):\n  the pool is searched for an accepting deployment, otherwise the first-pick\n  sites answer 400 assistant_prefill_unsupported (param messages) before any\n  upstream call, with the per-call check kept as a backstop. A /v1/messages\n  body relayed as received to an anthropic deployment is never checked; a\n  bedrock translate hop is (isPassthroughHop mirrors passthroughRequestFor).\n- thinking disabled: rewritten to between_tools on Sonnet 5.5 (its documented\n  off switch, both halves proven) and dropped on the always-on families\n  (Fable 5.1 proven; Opus 5.5, Mythos 5.1 documented), where the request runs\n  as one without a thinking field, the block-binding default included.\n- Sonnet 5.5 joins the forced-tool-choice rejecters, and the bedrock adapter's\n  required branch (Converse any) now refuses the rejecters as tool already did.\n\nEvidence: Bedrock Converse probes with max_tokens 1 on 2026-10-14 (through\nthe gateway and directly), 19 overlay mutants caught, the whole non-Docker\nsuite with -race, golangci-lint, go-arch-lint and the compat suite green, a\nlive run of the new build against real Bedrock (200s with drop lines, the\nprefill 400, the forced-choice refusal, thinking disabled a 200 on all three\nfamilies). Three read-only review lanes plus a fresh re-read of the repairs;\nDECISIONS.md and docs/agents/LOGS.md record the design and the evidence.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-14T06:47:43Z",
          "url": "https://github.com/kelvran/gateway/commit/739b11df4285bc7206911fac4582efcf4dac8e2a"
        },
        "date": 1791969316649,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.410104,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.711832,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.645609,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.047458,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.323832,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.318779,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.775878,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.085679,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.997266,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.991173,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.447463,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.541276,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.326525,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.567253,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.632631,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.52981,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.367325,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.818847,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "044645d4fc2c64c0a695e81f456ded6b3d410746",
          "message": "feat(admin): mount Go 1.27's goroutineleak pprof profile under /admin/debug/pprof/\n\nRound-5 item 8, the second leg of Tier B item 7 (after the toolchain commit\n3607d09f, which it is gated on): the named profiles are mounted by name through\npprof.Handler, which answers 404 \"Unknown profile\" for a name the running\ntoolchain does not register, so on a 1.26 build this route would have been a\n404 behind a green route table.\n\n- internal/admin/routes.go: pprofProfiles gains \"goroutineleak\" (TierAdmin,\n  admin.enable_pprof, the same capPprofSeconds wrapper as its siblings); the\n  table is now 34 rows over 29 paths, thirteen pprof patterns, nine routes\n  that read seconds=.\n- New TestPprofGoroutineleakProfileIsServed asks for the profile itself (the\n  text header under debug=1 and text/plain): without the route the request\n  falls into the /admin/debug/pprof/ subtree and the index answers 200 HTML,\n  so a status-only test would not notice a missing route.\n- Count pins moved red-first: routes_test (33/34, 29 paths), limits_http_test\n  (ninth seconds route), openapi_contract_test (37 path items, 42 operations),\n  openapi_contract_admin_test (pprofGoroutineleak: 200/400/408/500).\n- OpenAPI: one path item cloned from goroutine (load -> mutate -> dump), with\n  an operation description naming the cost; docs: admin-api.md (route index,\n  pprof table, Timeouts row, pprof prose), config.md, config.example.yaml,\n  openapi.md counts, THREAT_MODEL's Denial of Service row + change log.\n- Cost, stated where operators and threat readers look: each collection\n  forces a leak-detecting GC cycle (two with seconds=, whatever its value) and\n  collections serialize on a package-level mutex in runtime/pprof, so a caller\n  looping it slows the whole process for the duration; the 60 s seconds cap and\n  write timeout bound the connection, not the GC work; off-by-default flag and\n  Admin tier as for its siblings -- accepted as the Admin tier's own power.\n- changelog: ## Added (additive on the OpenAPI document, VERSIONING § 2/§ 3);\n  RELEASE.md's qualifier sweep now greps gateway/openapi and config.example.yaml.\n\nRed first, 5 overlay mutants caught (including the wrong profile behind the\nright route, which only the explicit test sees), whole non-Docker suite -race +\nlint + arch-lint on go1.27.2, compat, check-doc-paths; live against a scratch\ngateway: 200 text header, the 60 s cap, a one-second delta, the viewer token\nrefused, the index listing the profile. Three read-only review lanes plus a\nre-read; details in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-15T07:36:19Z",
          "url": "https://github.com/kelvran/gateway/commit/044645d4fc2c64c0a695e81f456ded6b3d410746"
        },
        "date": 1792054100961,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.493915,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.923728,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.05018,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.106297,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.382788,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.274862,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.190577,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 573.67452,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 576.873662,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.077262,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.533297,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.629838,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.398231,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.683207,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.731194,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.012741,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.873005,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.491285,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5ac164af0e05fff0d7e5412511825a80fbd7eb7f",
          "message": "ci(gateway): stop persisting the token in the gateway job's checkout\n\nThe gateway job runs the test code of whatever commit it checks out -- a pull\nrequest's included -- and pushes nothing, so the GITHUB_TOKEN has no business\nsitting in .git/config for that code to read. The compat, evals and docs-links\njobs already set persist-credentials: false on their checkouts; the\n2026-10-16 role-scoping review (docs/agents/LOGS.md, the ci-mirror entry's\nINFO finding and the item-25 entry's follow-up) flagged this job as the odd\none out. One key on one step; local git commands keep working, only the\nremote auth header goes. The proto and publish-image checkouts still persist\nit -- proto for the same reason could follow, publish-image pushes and is\nleft alone deliberately.\n\nVerification: actionlint (no new finding); the two tests that read ci.yml\n(TestOneGoToolchain, TestOpenAPIBreakingGateIsWired); the whole non-Docker\nsuite; CI on this push is the live proof that the job needs no token after\ncheckout.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T07:39:28Z",
          "url": "https://github.com/kelvran/gateway/commit/5ac164af0e05fff0d7e5412511825a80fbd7eb7f"
        },
        "date": 1792140221681,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.502722,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.723124,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.673144,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.950327,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.805866,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.62772,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 566.549555,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 571.964605,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 573.932313,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.832563,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.829599,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.530018,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.371161,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.584487,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.597237,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.698278,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.396287,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.86458,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62",
          "message": "perf(ratelimit): one gate script for RPM, TPM and tokens-per-day and one settlement script for both token dimensions -- 8.0 -> 5.0 Redis round trips per billable request; a refused request consumes nothing (round-5 item 10 phase 2b)\n\nAfter phase 2a a billable Redis-mode request still made three pre-call rate-limit calls, each\nconditional on the previous one, a fourth releasing the minute reservation on a tokens-per-day\nrefusal, and two settle calls after the response. The three become one script that reserves nothing\nunless all three dimensions admit, the two settles one script.\n\n- redislimiter: admitLuaSrc (KEYS: the RPM hash, the TPM TAT and history, the day TAT and\n  history) evaluates RPM, then TPM, then tokens-per-day -- the day cold cap lowered to the minute\n  cost it has just sized, dayColdStartCap's rule -- and reserves every dimension only on a full\n  admit; the RPM state is still persisted on every call (TTL refresh, Allow's own write), the token\n  taken only on an admit; the RPM part keeps the client clock and the GCRA parts Redis TIME, as before. Returns\n  {allowed, refused_by, retry_after, tpm_cost, tpd_cost, tpd_cold}, floats tostring()'d.\n  settlePairLuaSrc settles up to two dimensions in one EVAL (not a pipeline: go-redis's NOSCRIPT\n  fallback is inert inside one and a retried pipeline would settle twice).\n- ratelimit: RedisBackend gains Admit and SettleTokens over the new leaf package\n  ratelimit/admission (redislimiter keeps satisfying the interface structurally, without\n  importing ratelimit); KeyLimiter.Admit builds the request (per-model RPM/TPM keys, the day key\n  with the 1/24 cold cap) and maps the result with the cold-refusal tolerance; in memory it runs\n  the three buckets and, for parity, refunds the RPM token (TokenBucket.Credit) and releases the\n  minute reservation when a later dimension refuses. KeyLimiter.SettleTokens keeps finalize's\n  per-dimension gates and skips the call when nothing is configured. .go-arch-lint.yml declares the\n  leaf as the ratelimit-admission component the ratelimit component may depend on.\n- dataplane: checkRateLimit is one Admit call -- a backend error fails the whole gate open once\n  (one ratelimit_backend_unavailable line, one kelvran.ratelimit.fail_open increment, nothing\n  reserved); a day refusal keeps its wait; RPM and TPM refusals keep the backoff alone. finalize\n  settles both token dimensions with one SettleTokens call.\n- tests: redislimiter admit_test.go (real Redis: a fresh key reserves all three; nothing written\n  on a TPM, day or RPM refusal; off dimensions; the paired settle teaches the mean), ratelimit\n  admit_test.go (in-memory refund and release; the Redis request's keys and cold cap; refusal\n  mapping incl. the %.14g cold case; settle entries and gates), dataplane admit_gate_test.go (one\n  gate call, a day refusal reserving nothing, one fail-open for all dimensions, one paired settle,\n  two streaming twins); the three Redis-mode tokens-per-day tests and the fail-open table\n  re-pinned to the gate; four fakes extended (a fifth inherits by embedding) and one new gate fake;\n  the streaming harness gains a limiter-taking form.\n- docs: FAILURE-MODES R1 (the gate), R2/R2b historical with dated notes, the settle-discard bullet\n  and a double-settle known gap; TELEMETRY, metrics-and-logs, the how-to, config.md, caching,\n  glossary, troubleshooting, data-plane-api; Implemented notes on the distributed-rate-limiting\n  and TOCTOU RFCs (+ a Corrected note on the stale addendum); ARCHITECTURE; BENCHMARKS 2026-10-17\n  record; the round-5 report's item-10 note; changelog Changed; DECISIONS; LOGS.\n\nVerification: red first, then green; 15 one-at-a-time mutants, all caught; gofmt, vet,\ngolangci-lint, go-arch-lint; the redislimiter package through Docker under -race; the real-Redis\ncmd/gateway integration tests; the whole non-Docker suite; compat module; check-doc-paths; lychee;\na live run of the real recipe against a scratch Redis (S1a/S1r/S4) recorded in BENCHMARKS.md;\nreview lanes and a re-read as recorded in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T07:35:49Z",
          "url": "https://github.com/kelvran/gateway/commit/5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62"
        },
        "date": 1792224910509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.410669,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.887577,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.022684,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.070807,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.360628,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.614139,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.660973,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 573.424087,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 575.573943,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.059415,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.479952,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.632124,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.401714,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.740351,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.784215,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.583156,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.617478,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.805106,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.003316749585406,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.0049751243781095,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.908118,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.952339,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.753047,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62",
          "message": "perf(ratelimit): one gate script for RPM, TPM and tokens-per-day and one settlement script for both token dimensions -- 8.0 -> 5.0 Redis round trips per billable request; a refused request consumes nothing (round-5 item 10 phase 2b)\n\nAfter phase 2a a billable Redis-mode request still made three pre-call rate-limit calls, each\nconditional on the previous one, a fourth releasing the minute reservation on a tokens-per-day\nrefusal, and two settle calls after the response. The three become one script that reserves nothing\nunless all three dimensions admit, the two settles one script.\n\n- redislimiter: admitLuaSrc (KEYS: the RPM hash, the TPM TAT and history, the day TAT and\n  history) evaluates RPM, then TPM, then tokens-per-day -- the day cold cap lowered to the minute\n  cost it has just sized, dayColdStartCap's rule -- and reserves every dimension only on a full\n  admit; the RPM state is still persisted on every call (TTL refresh, Allow's own write), the token\n  taken only on an admit; the RPM part keeps the client clock and the GCRA parts Redis TIME, as before. Returns\n  {allowed, refused_by, retry_after, tpm_cost, tpd_cost, tpd_cold}, floats tostring()'d.\n  settlePairLuaSrc settles up to two dimensions in one EVAL (not a pipeline: go-redis's NOSCRIPT\n  fallback is inert inside one and a retried pipeline would settle twice).\n- ratelimit: RedisBackend gains Admit and SettleTokens over the new leaf package\n  ratelimit/admission (redislimiter keeps satisfying the interface structurally, without\n  importing ratelimit); KeyLimiter.Admit builds the request (per-model RPM/TPM keys, the day key\n  with the 1/24 cold cap) and maps the result with the cold-refusal tolerance; in memory it runs\n  the three buckets and, for parity, refunds the RPM token (TokenBucket.Credit) and releases the\n  minute reservation when a later dimension refuses. KeyLimiter.SettleTokens keeps finalize's\n  per-dimension gates and skips the call when nothing is configured. .go-arch-lint.yml declares the\n  leaf as the ratelimit-admission component the ratelimit component may depend on.\n- dataplane: checkRateLimit is one Admit call -- a backend error fails the whole gate open once\n  (one ratelimit_backend_unavailable line, one kelvran.ratelimit.fail_open increment, nothing\n  reserved); a day refusal keeps its wait; RPM and TPM refusals keep the backoff alone. finalize\n  settles both token dimensions with one SettleTokens call.\n- tests: redislimiter admit_test.go (real Redis: a fresh key reserves all three; nothing written\n  on a TPM, day or RPM refusal; off dimensions; the paired settle teaches the mean), ratelimit\n  admit_test.go (in-memory refund and release; the Redis request's keys and cold cap; refusal\n  mapping incl. the %.14g cold case; settle entries and gates), dataplane admit_gate_test.go (one\n  gate call, a day refusal reserving nothing, one fail-open for all dimensions, one paired settle,\n  two streaming twins); the three Redis-mode tokens-per-day tests and the fail-open table\n  re-pinned to the gate; four fakes extended (a fifth inherits by embedding) and one new gate fake;\n  the streaming harness gains a limiter-taking form.\n- docs: FAILURE-MODES R1 (the gate), R2/R2b historical with dated notes, the settle-discard bullet\n  and a double-settle known gap; TELEMETRY, metrics-and-logs, the how-to, config.md, caching,\n  glossary, troubleshooting, data-plane-api; Implemented notes on the distributed-rate-limiting\n  and TOCTOU RFCs (+ a Corrected note on the stale addendum); ARCHITECTURE; BENCHMARKS 2026-10-17\n  record; the round-5 report's item-10 note; changelog Changed; DECISIONS; LOGS.\n\nVerification: red first, then green; 15 one-at-a-time mutants, all caught; gofmt, vet,\ngolangci-lint, go-arch-lint; the redislimiter package through Docker under -race; the real-Redis\ncmd/gateway integration tests; the whole non-Docker suite; compat module; check-doc-paths; lychee;\na live run of the real recipe against a scratch Redis (S1a/S1r/S4) recorded in BENCHMARKS.md;\nreview lanes and a re-read as recorded in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T07:35:49Z",
          "url": "https://github.com/kelvran/gateway/commit/5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62"
        },
        "date": 1792312339551,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.912699,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.508627,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.535585,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.479629,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.838405,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.939531,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.488076,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.196707,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.526569,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.176856,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.616393,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.629315,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.469235,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.721317,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.835867,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.80066,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.770148,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.858519,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.007254,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.987904,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.558579,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62",
          "message": "perf(ratelimit): one gate script for RPM, TPM and tokens-per-day and one settlement script for both token dimensions -- 8.0 -> 5.0 Redis round trips per billable request; a refused request consumes nothing (round-5 item 10 phase 2b)\n\nAfter phase 2a a billable Redis-mode request still made three pre-call rate-limit calls, each\nconditional on the previous one, a fourth releasing the minute reservation on a tokens-per-day\nrefusal, and two settle calls after the response. The three become one script that reserves nothing\nunless all three dimensions admit, the two settles one script.\n\n- redislimiter: admitLuaSrc (KEYS: the RPM hash, the TPM TAT and history, the day TAT and\n  history) evaluates RPM, then TPM, then tokens-per-day -- the day cold cap lowered to the minute\n  cost it has just sized, dayColdStartCap's rule -- and reserves every dimension only on a full\n  admit; the RPM state is still persisted on every call (TTL refresh, Allow's own write), the token\n  taken only on an admit; the RPM part keeps the client clock and the GCRA parts Redis TIME, as before. Returns\n  {allowed, refused_by, retry_after, tpm_cost, tpd_cost, tpd_cold}, floats tostring()'d.\n  settlePairLuaSrc settles up to two dimensions in one EVAL (not a pipeline: go-redis's NOSCRIPT\n  fallback is inert inside one and a retried pipeline would settle twice).\n- ratelimit: RedisBackend gains Admit and SettleTokens over the new leaf package\n  ratelimit/admission (redislimiter keeps satisfying the interface structurally, without\n  importing ratelimit); KeyLimiter.Admit builds the request (per-model RPM/TPM keys, the day key\n  with the 1/24 cold cap) and maps the result with the cold-refusal tolerance; in memory it runs\n  the three buckets and, for parity, refunds the RPM token (TokenBucket.Credit) and releases the\n  minute reservation when a later dimension refuses. KeyLimiter.SettleTokens keeps finalize's\n  per-dimension gates and skips the call when nothing is configured. .go-arch-lint.yml declares the\n  leaf as the ratelimit-admission component the ratelimit component may depend on.\n- dataplane: checkRateLimit is one Admit call -- a backend error fails the whole gate open once\n  (one ratelimit_backend_unavailable line, one kelvran.ratelimit.fail_open increment, nothing\n  reserved); a day refusal keeps its wait; RPM and TPM refusals keep the backoff alone. finalize\n  settles both token dimensions with one SettleTokens call.\n- tests: redislimiter admit_test.go (real Redis: a fresh key reserves all three; nothing written\n  on a TPM, day or RPM refusal; off dimensions; the paired settle teaches the mean), ratelimit\n  admit_test.go (in-memory refund and release; the Redis request's keys and cold cap; refusal\n  mapping incl. the %.14g cold case; settle entries and gates), dataplane admit_gate_test.go (one\n  gate call, a day refusal reserving nothing, one fail-open for all dimensions, one paired settle,\n  two streaming twins); the three Redis-mode tokens-per-day tests and the fail-open table\n  re-pinned to the gate; four fakes extended (a fifth inherits by embedding) and one new gate fake;\n  the streaming harness gains a limiter-taking form.\n- docs: FAILURE-MODES R1 (the gate), R2/R2b historical with dated notes, the settle-discard bullet\n  and a double-settle known gap; TELEMETRY, metrics-and-logs, the how-to, config.md, caching,\n  glossary, troubleshooting, data-plane-api; Implemented notes on the distributed-rate-limiting\n  and TOCTOU RFCs (+ a Corrected note on the stale addendum); ARCHITECTURE; BENCHMARKS 2026-10-17\n  record; the round-5 report's item-10 note; changelog Changed; DECISIONS; LOGS.\n\nVerification: red first, then green; 15 one-at-a-time mutants, all caught; gofmt, vet,\ngolangci-lint, go-arch-lint; the redislimiter package through Docker under -race; the real-Redis\ncmd/gateway integration tests; the whole non-Docker suite; compat module; check-doc-paths; lychee;\na live run of the real recipe against a scratch Redis (S1a/S1r/S4) recorded in BENCHMARKS.md;\nreview lanes and a re-read as recorded in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T07:35:49Z",
          "url": "https://github.com/kelvran/gateway/commit/5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62"
        },
        "date": 1792402413018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.409599,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.892219,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.121246,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.358812,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.038099,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.379048,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.635528,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 573.083238,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 575.734383,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.231775,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.777145,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.587448,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.43535,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.743863,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.836024,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.72263,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.419695,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.563759,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.929138,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.782271,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.420503,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.000663349917081,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62",
          "message": "perf(ratelimit): one gate script for RPM, TPM and tokens-per-day and one settlement script for both token dimensions -- 8.0 -> 5.0 Redis round trips per billable request; a refused request consumes nothing (round-5 item 10 phase 2b)\n\nAfter phase 2a a billable Redis-mode request still made three pre-call rate-limit calls, each\nconditional on the previous one, a fourth releasing the minute reservation on a tokens-per-day\nrefusal, and two settle calls after the response. The three become one script that reserves nothing\nunless all three dimensions admit, the two settles one script.\n\n- redislimiter: admitLuaSrc (KEYS: the RPM hash, the TPM TAT and history, the day TAT and\n  history) evaluates RPM, then TPM, then tokens-per-day -- the day cold cap lowered to the minute\n  cost it has just sized, dayColdStartCap's rule -- and reserves every dimension only on a full\n  admit; the RPM state is still persisted on every call (TTL refresh, Allow's own write), the token\n  taken only on an admit; the RPM part keeps the client clock and the GCRA parts Redis TIME, as before. Returns\n  {allowed, refused_by, retry_after, tpm_cost, tpd_cost, tpd_cold}, floats tostring()'d.\n  settlePairLuaSrc settles up to two dimensions in one EVAL (not a pipeline: go-redis's NOSCRIPT\n  fallback is inert inside one and a retried pipeline would settle twice).\n- ratelimit: RedisBackend gains Admit and SettleTokens over the new leaf package\n  ratelimit/admission (redislimiter keeps satisfying the interface structurally, without\n  importing ratelimit); KeyLimiter.Admit builds the request (per-model RPM/TPM keys, the day key\n  with the 1/24 cold cap) and maps the result with the cold-refusal tolerance; in memory it runs\n  the three buckets and, for parity, refunds the RPM token (TokenBucket.Credit) and releases the\n  minute reservation when a later dimension refuses. KeyLimiter.SettleTokens keeps finalize's\n  per-dimension gates and skips the call when nothing is configured. .go-arch-lint.yml declares the\n  leaf as the ratelimit-admission component the ratelimit component may depend on.\n- dataplane: checkRateLimit is one Admit call -- a backend error fails the whole gate open once\n  (one ratelimit_backend_unavailable line, one kelvran.ratelimit.fail_open increment, nothing\n  reserved); a day refusal keeps its wait; RPM and TPM refusals keep the backoff alone. finalize\n  settles both token dimensions with one SettleTokens call.\n- tests: redislimiter admit_test.go (real Redis: a fresh key reserves all three; nothing written\n  on a TPM, day or RPM refusal; off dimensions; the paired settle teaches the mean), ratelimit\n  admit_test.go (in-memory refund and release; the Redis request's keys and cold cap; refusal\n  mapping incl. the %.14g cold case; settle entries and gates), dataplane admit_gate_test.go (one\n  gate call, a day refusal reserving nothing, one fail-open for all dimensions, one paired settle,\n  two streaming twins); the three Redis-mode tokens-per-day tests and the fail-open table\n  re-pinned to the gate; four fakes extended (a fifth inherits by embedding) and one new gate fake;\n  the streaming harness gains a limiter-taking form.\n- docs: FAILURE-MODES R1 (the gate), R2/R2b historical with dated notes, the settle-discard bullet\n  and a double-settle known gap; TELEMETRY, metrics-and-logs, the how-to, config.md, caching,\n  glossary, troubleshooting, data-plane-api; Implemented notes on the distributed-rate-limiting\n  and TOCTOU RFCs (+ a Corrected note on the stale addendum); ARCHITECTURE; BENCHMARKS 2026-10-17\n  record; the round-5 report's item-10 note; changelog Changed; DECISIONS; LOGS.\n\nVerification: red first, then green; 15 one-at-a-time mutants, all caught; gofmt, vet,\ngolangci-lint, go-arch-lint; the redislimiter package through Docker under -race; the real-Redis\ncmd/gateway integration tests; the whole non-Docker suite; compat module; check-doc-paths; lychee;\na live run of the real recipe against a scratch Redis (S1a/S1r/S4) recorded in BENCHMARKS.md;\nreview lanes and a re-read as recorded in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T07:35:49Z",
          "url": "https://github.com/kelvran/gateway/commit/5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62"
        },
        "date": 1792487257887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.552713,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.002956,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.213143,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.071835,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.413204,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.656206,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.981214,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.609721,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 582.073001,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.019654,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.473039,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.635143,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.400151,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.6606,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.649893,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.492819,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.435031,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.62474,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.000663349917081,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.825374,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.817647,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.440461,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.000995024875622,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.001326699834163,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62",
          "message": "perf(ratelimit): one gate script for RPM, TPM and tokens-per-day and one settlement script for both token dimensions -- 8.0 -> 5.0 Redis round trips per billable request; a refused request consumes nothing (round-5 item 10 phase 2b)\n\nAfter phase 2a a billable Redis-mode request still made three pre-call rate-limit calls, each\nconditional on the previous one, a fourth releasing the minute reservation on a tokens-per-day\nrefusal, and two settle calls after the response. The three become one script that reserves nothing\nunless all three dimensions admit, the two settles one script.\n\n- redislimiter: admitLuaSrc (KEYS: the RPM hash, the TPM TAT and history, the day TAT and\n  history) evaluates RPM, then TPM, then tokens-per-day -- the day cold cap lowered to the minute\n  cost it has just sized, dayColdStartCap's rule -- and reserves every dimension only on a full\n  admit; the RPM state is still persisted on every call (TTL refresh, Allow's own write), the token\n  taken only on an admit; the RPM part keeps the client clock and the GCRA parts Redis TIME, as before. Returns\n  {allowed, refused_by, retry_after, tpm_cost, tpd_cost, tpd_cold}, floats tostring()'d.\n  settlePairLuaSrc settles up to two dimensions in one EVAL (not a pipeline: go-redis's NOSCRIPT\n  fallback is inert inside one and a retried pipeline would settle twice).\n- ratelimit: RedisBackend gains Admit and SettleTokens over the new leaf package\n  ratelimit/admission (redislimiter keeps satisfying the interface structurally, without\n  importing ratelimit); KeyLimiter.Admit builds the request (per-model RPM/TPM keys, the day key\n  with the 1/24 cold cap) and maps the result with the cold-refusal tolerance; in memory it runs\n  the three buckets and, for parity, refunds the RPM token (TokenBucket.Credit) and releases the\n  minute reservation when a later dimension refuses. KeyLimiter.SettleTokens keeps finalize's\n  per-dimension gates and skips the call when nothing is configured. .go-arch-lint.yml declares the\n  leaf as the ratelimit-admission component the ratelimit component may depend on.\n- dataplane: checkRateLimit is one Admit call -- a backend error fails the whole gate open once\n  (one ratelimit_backend_unavailable line, one kelvran.ratelimit.fail_open increment, nothing\n  reserved); a day refusal keeps its wait; RPM and TPM refusals keep the backoff alone. finalize\n  settles both token dimensions with one SettleTokens call.\n- tests: redislimiter admit_test.go (real Redis: a fresh key reserves all three; nothing written\n  on a TPM, day or RPM refusal; off dimensions; the paired settle teaches the mean), ratelimit\n  admit_test.go (in-memory refund and release; the Redis request's keys and cold cap; refusal\n  mapping incl. the %.14g cold case; settle entries and gates), dataplane admit_gate_test.go (one\n  gate call, a day refusal reserving nothing, one fail-open for all dimensions, one paired settle,\n  two streaming twins); the three Redis-mode tokens-per-day tests and the fail-open table\n  re-pinned to the gate; four fakes extended (a fifth inherits by embedding) and one new gate fake;\n  the streaming harness gains a limiter-taking form.\n- docs: FAILURE-MODES R1 (the gate), R2/R2b historical with dated notes, the settle-discard bullet\n  and a double-settle known gap; TELEMETRY, metrics-and-logs, the how-to, config.md, caching,\n  glossary, troubleshooting, data-plane-api; Implemented notes on the distributed-rate-limiting\n  and TOCTOU RFCs (+ a Corrected note on the stale addendum); ARCHITECTURE; BENCHMARKS 2026-10-17\n  record; the round-5 report's item-10 note; changelog Changed; DECISIONS; LOGS.\n\nVerification: red first, then green; 15 one-at-a-time mutants, all caught; gofmt, vet,\ngolangci-lint, go-arch-lint; the redislimiter package through Docker under -race; the real-Redis\ncmd/gateway integration tests; the whole non-Docker suite; compat module; check-doc-paths; lychee;\na live run of the real recipe against a scratch Redis (S1a/S1r/S4) recorded in BENCHMARKS.md;\nreview lanes and a re-read as recorded in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T07:35:49Z",
          "url": "https://github.com/kelvran/gateway/commit/5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62"
        },
        "date": 1792573580288,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 2.034111,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.955434,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.477965,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.776326,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.619515,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 206.603562,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.472408,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.270336,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.711272,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.39629,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.089777,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.749185,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.54687,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.972747,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.912716,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 3.450699,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 6.180179,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 8.712081,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.001990049751244,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.002985074626865,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.613266,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 55.098413,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 57.140826,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.002321724709784,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.003316749585406,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62",
          "message": "perf(ratelimit): one gate script for RPM, TPM and tokens-per-day and one settlement script for both token dimensions -- 8.0 -> 5.0 Redis round trips per billable request; a refused request consumes nothing (round-5 item 10 phase 2b)\n\nAfter phase 2a a billable Redis-mode request still made three pre-call rate-limit calls, each\nconditional on the previous one, a fourth releasing the minute reservation on a tokens-per-day\nrefusal, and two settle calls after the response. The three become one script that reserves nothing\nunless all three dimensions admit, the two settles one script.\n\n- redislimiter: admitLuaSrc (KEYS: the RPM hash, the TPM TAT and history, the day TAT and\n  history) evaluates RPM, then TPM, then tokens-per-day -- the day cold cap lowered to the minute\n  cost it has just sized, dayColdStartCap's rule -- and reserves every dimension only on a full\n  admit; the RPM state is still persisted on every call (TTL refresh, Allow's own write), the token\n  taken only on an admit; the RPM part keeps the client clock and the GCRA parts Redis TIME, as before. Returns\n  {allowed, refused_by, retry_after, tpm_cost, tpd_cost, tpd_cold}, floats tostring()'d.\n  settlePairLuaSrc settles up to two dimensions in one EVAL (not a pipeline: go-redis's NOSCRIPT\n  fallback is inert inside one and a retried pipeline would settle twice).\n- ratelimit: RedisBackend gains Admit and SettleTokens over the new leaf package\n  ratelimit/admission (redislimiter keeps satisfying the interface structurally, without\n  importing ratelimit); KeyLimiter.Admit builds the request (per-model RPM/TPM keys, the day key\n  with the 1/24 cold cap) and maps the result with the cold-refusal tolerance; in memory it runs\n  the three buckets and, for parity, refunds the RPM token (TokenBucket.Credit) and releases the\n  minute reservation when a later dimension refuses. KeyLimiter.SettleTokens keeps finalize's\n  per-dimension gates and skips the call when nothing is configured. .go-arch-lint.yml declares the\n  leaf as the ratelimit-admission component the ratelimit component may depend on.\n- dataplane: checkRateLimit is one Admit call -- a backend error fails the whole gate open once\n  (one ratelimit_backend_unavailable line, one kelvran.ratelimit.fail_open increment, nothing\n  reserved); a day refusal keeps its wait; RPM and TPM refusals keep the backoff alone. finalize\n  settles both token dimensions with one SettleTokens call.\n- tests: redislimiter admit_test.go (real Redis: a fresh key reserves all three; nothing written\n  on a TPM, day or RPM refusal; off dimensions; the paired settle teaches the mean), ratelimit\n  admit_test.go (in-memory refund and release; the Redis request's keys and cold cap; refusal\n  mapping incl. the %.14g cold case; settle entries and gates), dataplane admit_gate_test.go (one\n  gate call, a day refusal reserving nothing, one fail-open for all dimensions, one paired settle,\n  two streaming twins); the three Redis-mode tokens-per-day tests and the fail-open table\n  re-pinned to the gate; four fakes extended (a fifth inherits by embedding) and one new gate fake;\n  the streaming harness gains a limiter-taking form.\n- docs: FAILURE-MODES R1 (the gate), R2/R2b historical with dated notes, the settle-discard bullet\n  and a double-settle known gap; TELEMETRY, metrics-and-logs, the how-to, config.md, caching,\n  glossary, troubleshooting, data-plane-api; Implemented notes on the distributed-rate-limiting\n  and TOCTOU RFCs (+ a Corrected note on the stale addendum); ARCHITECTURE; BENCHMARKS 2026-10-17\n  record; the round-5 report's item-10 note; changelog Changed; DECISIONS; LOGS.\n\nVerification: red first, then green; 15 one-at-a-time mutants, all caught; gofmt, vet,\ngolangci-lint, go-arch-lint; the redislimiter package through Docker under -race; the real-Redis\ncmd/gateway integration tests; the whole non-Docker suite; compat module; check-doc-paths; lychee;\na live run of the real recipe against a scratch Redis (S1a/S1r/S4) recorded in BENCHMARKS.md;\nreview lanes and a re-read as recorded in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T07:35:49Z",
          "url": "https://github.com/kelvran/gateway/commit/5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62"
        },
        "date": 1792660124958,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.663448,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.083944,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.432333,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.352827,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.037191,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.357146,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.366057,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.170114,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 576.055013,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.312324,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.662377,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.75887,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.435421,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.758499,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.813468,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 3.003267,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.982337,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.309004,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.18236,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.553389,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.459927,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62",
          "message": "perf(ratelimit): one gate script for RPM, TPM and tokens-per-day and one settlement script for both token dimensions -- 8.0 -> 5.0 Redis round trips per billable request; a refused request consumes nothing (round-5 item 10 phase 2b)\n\nAfter phase 2a a billable Redis-mode request still made three pre-call rate-limit calls, each\nconditional on the previous one, a fourth releasing the minute reservation on a tokens-per-day\nrefusal, and two settle calls after the response. The three become one script that reserves nothing\nunless all three dimensions admit, the two settles one script.\n\n- redislimiter: admitLuaSrc (KEYS: the RPM hash, the TPM TAT and history, the day TAT and\n  history) evaluates RPM, then TPM, then tokens-per-day -- the day cold cap lowered to the minute\n  cost it has just sized, dayColdStartCap's rule -- and reserves every dimension only on a full\n  admit; the RPM state is still persisted on every call (TTL refresh, Allow's own write), the token\n  taken only on an admit; the RPM part keeps the client clock and the GCRA parts Redis TIME, as before. Returns\n  {allowed, refused_by, retry_after, tpm_cost, tpd_cost, tpd_cold}, floats tostring()'d.\n  settlePairLuaSrc settles up to two dimensions in one EVAL (not a pipeline: go-redis's NOSCRIPT\n  fallback is inert inside one and a retried pipeline would settle twice).\n- ratelimit: RedisBackend gains Admit and SettleTokens over the new leaf package\n  ratelimit/admission (redislimiter keeps satisfying the interface structurally, without\n  importing ratelimit); KeyLimiter.Admit builds the request (per-model RPM/TPM keys, the day key\n  with the 1/24 cold cap) and maps the result with the cold-refusal tolerance; in memory it runs\n  the three buckets and, for parity, refunds the RPM token (TokenBucket.Credit) and releases the\n  minute reservation when a later dimension refuses. KeyLimiter.SettleTokens keeps finalize's\n  per-dimension gates and skips the call when nothing is configured. .go-arch-lint.yml declares the\n  leaf as the ratelimit-admission component the ratelimit component may depend on.\n- dataplane: checkRateLimit is one Admit call -- a backend error fails the whole gate open once\n  (one ratelimit_backend_unavailable line, one kelvran.ratelimit.fail_open increment, nothing\n  reserved); a day refusal keeps its wait; RPM and TPM refusals keep the backoff alone. finalize\n  settles both token dimensions with one SettleTokens call.\n- tests: redislimiter admit_test.go (real Redis: a fresh key reserves all three; nothing written\n  on a TPM, day or RPM refusal; off dimensions; the paired settle teaches the mean), ratelimit\n  admit_test.go (in-memory refund and release; the Redis request's keys and cold cap; refusal\n  mapping incl. the %.14g cold case; settle entries and gates), dataplane admit_gate_test.go (one\n  gate call, a day refusal reserving nothing, one fail-open for all dimensions, one paired settle,\n  two streaming twins); the three Redis-mode tokens-per-day tests and the fail-open table\n  re-pinned to the gate; four fakes extended (a fifth inherits by embedding) and one new gate fake;\n  the streaming harness gains a limiter-taking form.\n- docs: FAILURE-MODES R1 (the gate), R2/R2b historical with dated notes, the settle-discard bullet\n  and a double-settle known gap; TELEMETRY, metrics-and-logs, the how-to, config.md, caching,\n  glossary, troubleshooting, data-plane-api; Implemented notes on the distributed-rate-limiting\n  and TOCTOU RFCs (+ a Corrected note on the stale addendum); ARCHITECTURE; BENCHMARKS 2026-10-17\n  record; the round-5 report's item-10 note; changelog Changed; DECISIONS; LOGS.\n\nVerification: red first, then green; 15 one-at-a-time mutants, all caught; gofmt, vet,\ngolangci-lint, go-arch-lint; the redislimiter package through Docker under -race; the real-Redis\ncmd/gateway integration tests; the whole non-Docker suite; compat module; check-doc-paths; lychee;\na live run of the real recipe against a scratch Redis (S1a/S1r/S4) recorded in BENCHMARKS.md;\nreview lanes and a re-read as recorded in docs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T07:35:49Z",
          "url": "https://github.com/kelvran/gateway/commit/5c7fa0ac034b91fc70aa1b26b9f9d79a42cccb62"
        },
        "date": 1792746162555,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.582486,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.343465,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.905716,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.337775,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.022416,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.275775,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.472574,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.051169,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.212132,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.271393,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.575849,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.580764,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.38192,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.714939,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.794972,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.192879,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.099959,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.338701,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.001990049751244,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.002985074626865,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.491847,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.850988,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 57.134332,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "96915141ab7f232ff26f650aaf5960db7d1f8393",
          "message": "refactor(redis): one go-redis client for the rate limiter, the budget and the ledger when they share a Redis, and the request builders their Redis paths use (round-5 item 10 phase 2c-1)\n\nPhase 2c reaches the report's 2.0 round trips by fusing the pre-call scripts\ninto one EVAL and the post-call scripts into another, which needs ONE client\nunder the three stores. This first commit lays that groundwork without\nchanging what a request does: it still costs 5.0 round trips.\n\n- cmd/gateway: when rate_limit.redis_addr and budget.redis_addr name the same\n  Redis (same address, username, resolved password, TLS; the ledger follows\n  the budget) openSharedRedis builds ONE client with exactly ONE hook labelled\n  \"shared\" (go-redis appends hooks, so one per store would count every command\n  three times). The match is conservative: two spellings of one host keep a\n  client per store and their own labels. sharedRedis hands each store a\n  release; the client closes when the last one is released, so Pipeline.Close\n  closes it once without an ErrClosed.\n- redislimiter / redisbudget / redisledger: NewOn constructors over a client\n  somebody else owns, with a closeFn (client.Close for Open, the release for\n  NewOn); Open is unchanged for callers.\n- Request builders and result mappers extracted from the paths that used them,\n  which now call them: ratelimit.KeyLimiter.PlanAdmit / PlanSettle and the\n  package-level ratelimit.MapAdmission; budget.PlanReserve / MapReservation / PlanReconcile and\n  Tracker.NoteAdjustFailure; redisledger.Store.PlanRecord; the dataplane's\n  ledgerEntry / noteLedgerFailure. A fused path reuses them instead of\n  copying the arithmetic.\n- tests: shared_redis_test.go (the match table, eligibility from config, the\n  refcounted close, one count per command under \"shared\", and two real-Redis\n  integration tests: 20 round trips over four billable requests all under\n  \"shared\" and the pool's connections gone from the server after\n  Pipeline.Close, and per-store labels unchanged when the addresses differ), NewOn\n  tests in all three stores, table tests for every extracted function.\n- docs: config.md, config.example.yaml, metrics-and-logs.md, TELEMETRY.md,\n  FAILURE-MODES.md (the one shared pool), the virtual-keys how-to, ARCHITECTURE.md, changelog, the round-5 report note,\n  BENCHMARKS.md record, DECISIONS (the owner's four answers: 2c in three\n  commits, single fused EVALs instead of pipelines, concurrency check first,\n  a budget refusal keeps today's behaviour), LOGS.\n\nVerification: red first, then green; 24 one-at-a-time mutants all caught (two\nfirst tripped the compiler and were re-run compile-safe, one survived a\ntautological test until a test pinned the explicit values, and the Docker\nones were re-run with green baselines and real failure text);\ngofmt, vet, golangci-lint, go-arch-lint; the three stores through Docker under\n-race; the whole non-Docker suite; compat module; check-doc-paths; lychee; a\nlive run of the real recipe (S1a/S1r/S4) at 5.0; review lanes as recorded in\ndocs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-23T11:06:44Z",
          "url": "https://github.com/kelvran/gateway/commit/96915141ab7f232ff26f650aaf5960db7d1f8393"
        },
        "date": 1792831017168,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.45974,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.865693,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.999642,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.311761,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.101455,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.18058,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.316609,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.357139,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 576.205158,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.400685,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.237773,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.743976,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.483726,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.751484,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.995369,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 3.443485,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 6.017434,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 7.913488,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.001326699834163,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.001990049751244,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.595949,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.750813,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.493403,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.000663349917081,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.000663349917081,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "96915141ab7f232ff26f650aaf5960db7d1f8393",
          "message": "refactor(redis): one go-redis client for the rate limiter, the budget and the ledger when they share a Redis, and the request builders their Redis paths use (round-5 item 10 phase 2c-1)\n\nPhase 2c reaches the report's 2.0 round trips by fusing the pre-call scripts\ninto one EVAL and the post-call scripts into another, which needs ONE client\nunder the three stores. This first commit lays that groundwork without\nchanging what a request does: it still costs 5.0 round trips.\n\n- cmd/gateway: when rate_limit.redis_addr and budget.redis_addr name the same\n  Redis (same address, username, resolved password, TLS; the ledger follows\n  the budget) openSharedRedis builds ONE client with exactly ONE hook labelled\n  \"shared\" (go-redis appends hooks, so one per store would count every command\n  three times). The match is conservative: two spellings of one host keep a\n  client per store and their own labels. sharedRedis hands each store a\n  release; the client closes when the last one is released, so Pipeline.Close\n  closes it once without an ErrClosed.\n- redislimiter / redisbudget / redisledger: NewOn constructors over a client\n  somebody else owns, with a closeFn (client.Close for Open, the release for\n  NewOn); Open is unchanged for callers.\n- Request builders and result mappers extracted from the paths that used them,\n  which now call them: ratelimit.KeyLimiter.PlanAdmit / PlanSettle and the\n  package-level ratelimit.MapAdmission; budget.PlanReserve / MapReservation / PlanReconcile and\n  Tracker.NoteAdjustFailure; redisledger.Store.PlanRecord; the dataplane's\n  ledgerEntry / noteLedgerFailure. A fused path reuses them instead of\n  copying the arithmetic.\n- tests: shared_redis_test.go (the match table, eligibility from config, the\n  refcounted close, one count per command under \"shared\", and two real-Redis\n  integration tests: 20 round trips over four billable requests all under\n  \"shared\" and the pool's connections gone from the server after\n  Pipeline.Close, and per-store labels unchanged when the addresses differ), NewOn\n  tests in all three stores, table tests for every extracted function.\n- docs: config.md, config.example.yaml, metrics-and-logs.md, TELEMETRY.md,\n  FAILURE-MODES.md (the one shared pool), the virtual-keys how-to, ARCHITECTURE.md, changelog, the round-5 report note,\n  BENCHMARKS.md record, DECISIONS (the owner's four answers: 2c in three\n  commits, single fused EVALs instead of pipelines, concurrency check first,\n  a budget refusal keeps today's behaviour), LOGS.\n\nVerification: red first, then green; 24 one-at-a-time mutants all caught (two\nfirst tripped the compiler and were re-run compile-safe, one survived a\ntautological test until a test pinned the explicit values, and the Docker\nones were re-run with green baselines and real failure text);\ngofmt, vet, golangci-lint, go-arch-lint; the three stores through Docker under\n-race; the whole non-Docker suite; compat module; check-doc-paths; lychee; a\nlive run of the real recipe (S1a/S1r/S4) at 5.0; review lanes as recorded in\ndocs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-23T11:06:44Z",
          "url": "https://github.com/kelvran/gateway/commit/96915141ab7f232ff26f650aaf5960db7d1f8393"
        },
        "date": 1792918546327,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.41755,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.985822,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.634852,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.00505,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.340105,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.385507,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.498356,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.541961,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.619492,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.937198,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.510435,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.501559,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.315843,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.598639,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.53994,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.23581,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.336394,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.482882,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.676799,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.678429,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.323345,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.000663349917081,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "96915141ab7f232ff26f650aaf5960db7d1f8393",
          "message": "refactor(redis): one go-redis client for the rate limiter, the budget and the ledger when they share a Redis, and the request builders their Redis paths use (round-5 item 10 phase 2c-1)\n\nPhase 2c reaches the report's 2.0 round trips by fusing the pre-call scripts\ninto one EVAL and the post-call scripts into another, which needs ONE client\nunder the three stores. This first commit lays that groundwork without\nchanging what a request does: it still costs 5.0 round trips.\n\n- cmd/gateway: when rate_limit.redis_addr and budget.redis_addr name the same\n  Redis (same address, username, resolved password, TLS; the ledger follows\n  the budget) openSharedRedis builds ONE client with exactly ONE hook labelled\n  \"shared\" (go-redis appends hooks, so one per store would count every command\n  three times). The match is conservative: two spellings of one host keep a\n  client per store and their own labels. sharedRedis hands each store a\n  release; the client closes when the last one is released, so Pipeline.Close\n  closes it once without an ErrClosed.\n- redislimiter / redisbudget / redisledger: NewOn constructors over a client\n  somebody else owns, with a closeFn (client.Close for Open, the release for\n  NewOn); Open is unchanged for callers.\n- Request builders and result mappers extracted from the paths that used them,\n  which now call them: ratelimit.KeyLimiter.PlanAdmit / PlanSettle and the\n  package-level ratelimit.MapAdmission; budget.PlanReserve / MapReservation / PlanReconcile and\n  Tracker.NoteAdjustFailure; redisledger.Store.PlanRecord; the dataplane's\n  ledgerEntry / noteLedgerFailure. A fused path reuses them instead of\n  copying the arithmetic.\n- tests: shared_redis_test.go (the match table, eligibility from config, the\n  refcounted close, one count per command under \"shared\", and two real-Redis\n  integration tests: 20 round trips over four billable requests all under\n  \"shared\" and the pool's connections gone from the server after\n  Pipeline.Close, and per-store labels unchanged when the addresses differ), NewOn\n  tests in all three stores, table tests for every extracted function.\n- docs: config.md, config.example.yaml, metrics-and-logs.md, TELEMETRY.md,\n  FAILURE-MODES.md (the one shared pool), the virtual-keys how-to, ARCHITECTURE.md, changelog, the round-5 report note,\n  BENCHMARKS.md record, DECISIONS (the owner's four answers: 2c in three\n  commits, single fused EVALs instead of pipelines, concurrency check first,\n  a budget refusal keeps today's behaviour), LOGS.\n\nVerification: red first, then green; 24 one-at-a-time mutants all caught (two\nfirst tripped the compiler and were re-run compile-safe, one survived a\ntautological test until a test pinned the explicit values, and the Docker\nones were re-run with green baselines and real failure text);\ngofmt, vet, golangci-lint, go-arch-lint; the three stores through Docker under\n-race; the whole non-Docker suite; compat module; check-doc-paths; lychee; a\nlive run of the real recipe (S1a/S1r/S4) at 5.0; review lanes as recorded in\ndocs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-23T11:06:44Z",
          "url": "https://github.com/kelvran/gateway/commit/96915141ab7f232ff26f650aaf5960db7d1f8393"
        },
        "date": 1793007427301,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 2.128632,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 4.068507,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.732498,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.739472,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.712259,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 206.23211,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.262495,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.672115,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.130384,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.452076,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.546093,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 12.190822,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.528457,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 1.052795,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.898022,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 3.166535,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.69667,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 8.38778,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.193892,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.436811,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.525807,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "96915141ab7f232ff26f650aaf5960db7d1f8393",
          "message": "refactor(redis): one go-redis client for the rate limiter, the budget and the ledger when they share a Redis, and the request builders their Redis paths use (round-5 item 10 phase 2c-1)\n\nPhase 2c reaches the report's 2.0 round trips by fusing the pre-call scripts\ninto one EVAL and the post-call scripts into another, which needs ONE client\nunder the three stores. This first commit lays that groundwork without\nchanging what a request does: it still costs 5.0 round trips.\n\n- cmd/gateway: when rate_limit.redis_addr and budget.redis_addr name the same\n  Redis (same address, username, resolved password, TLS; the ledger follows\n  the budget) openSharedRedis builds ONE client with exactly ONE hook labelled\n  \"shared\" (go-redis appends hooks, so one per store would count every command\n  three times). The match is conservative: two spellings of one host keep a\n  client per store and their own labels. sharedRedis hands each store a\n  release; the client closes when the last one is released, so Pipeline.Close\n  closes it once without an ErrClosed.\n- redislimiter / redisbudget / redisledger: NewOn constructors over a client\n  somebody else owns, with a closeFn (client.Close for Open, the release for\n  NewOn); Open is unchanged for callers.\n- Request builders and result mappers extracted from the paths that used them,\n  which now call them: ratelimit.KeyLimiter.PlanAdmit / PlanSettle and the\n  package-level ratelimit.MapAdmission; budget.PlanReserve / MapReservation / PlanReconcile and\n  Tracker.NoteAdjustFailure; redisledger.Store.PlanRecord; the dataplane's\n  ledgerEntry / noteLedgerFailure. A fused path reuses them instead of\n  copying the arithmetic.\n- tests: shared_redis_test.go (the match table, eligibility from config, the\n  refcounted close, one count per command under \"shared\", and two real-Redis\n  integration tests: 20 round trips over four billable requests all under\n  \"shared\" and the pool's connections gone from the server after\n  Pipeline.Close, and per-store labels unchanged when the addresses differ), NewOn\n  tests in all three stores, table tests for every extracted function.\n- docs: config.md, config.example.yaml, metrics-and-logs.md, TELEMETRY.md,\n  FAILURE-MODES.md (the one shared pool), the virtual-keys how-to, ARCHITECTURE.md, changelog, the round-5 report note,\n  BENCHMARKS.md record, DECISIONS (the owner's four answers: 2c in three\n  commits, single fused EVALs instead of pipelines, concurrency check first,\n  a budget refusal keeps today's behaviour), LOGS.\n\nVerification: red first, then green; 24 one-at-a-time mutants all caught (two\nfirst tripped the compiler and were re-run compile-safe, one survived a\ntautological test until a test pinned the explicit values, and the Docker\nones were re-run with green baselines and real failure text);\ngofmt, vet, golangci-lint, go-arch-lint; the three stores through Docker under\n-race; the whole non-Docker suite; compat module; check-doc-paths; lychee; a\nlive run of the real recipe (S1a/S1r/S4) at 5.0; review lanes as recorded in\ndocs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-23T11:06:44Z",
          "url": "https://github.com/kelvran/gateway/commit/96915141ab7f232ff26f650aaf5960db7d1f8393"
        },
        "date": 1793093620609,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.698125,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.348223,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.741239,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.507972,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.330854,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.906136,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.819166,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.149039,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.90921,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.617657,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.689582,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.808935,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.522618,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.827748,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 202.062278,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 3.236745,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.508514,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 7.073657,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.391072,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.548985,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.298634,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5.000331674958541,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5.000331674958541,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "96915141ab7f232ff26f650aaf5960db7d1f8393",
          "message": "refactor(redis): one go-redis client for the rate limiter, the budget and the ledger when they share a Redis, and the request builders their Redis paths use (round-5 item 10 phase 2c-1)\n\nPhase 2c reaches the report's 2.0 round trips by fusing the pre-call scripts\ninto one EVAL and the post-call scripts into another, which needs ONE client\nunder the three stores. This first commit lays that groundwork without\nchanging what a request does: it still costs 5.0 round trips.\n\n- cmd/gateway: when rate_limit.redis_addr and budget.redis_addr name the same\n  Redis (same address, username, resolved password, TLS; the ledger follows\n  the budget) openSharedRedis builds ONE client with exactly ONE hook labelled\n  \"shared\" (go-redis appends hooks, so one per store would count every command\n  three times). The match is conservative: two spellings of one host keep a\n  client per store and their own labels. sharedRedis hands each store a\n  release; the client closes when the last one is released, so Pipeline.Close\n  closes it once without an ErrClosed.\n- redislimiter / redisbudget / redisledger: NewOn constructors over a client\n  somebody else owns, with a closeFn (client.Close for Open, the release for\n  NewOn); Open is unchanged for callers.\n- Request builders and result mappers extracted from the paths that used them,\n  which now call them: ratelimit.KeyLimiter.PlanAdmit / PlanSettle and the\n  package-level ratelimit.MapAdmission; budget.PlanReserve / MapReservation / PlanReconcile and\n  Tracker.NoteAdjustFailure; redisledger.Store.PlanRecord; the dataplane's\n  ledgerEntry / noteLedgerFailure. A fused path reuses them instead of\n  copying the arithmetic.\n- tests: shared_redis_test.go (the match table, eligibility from config, the\n  refcounted close, one count per command under \"shared\", and two real-Redis\n  integration tests: 20 round trips over four billable requests all under\n  \"shared\" and the pool's connections gone from the server after\n  Pipeline.Close, and per-store labels unchanged when the addresses differ), NewOn\n  tests in all three stores, table tests for every extracted function.\n- docs: config.md, config.example.yaml, metrics-and-logs.md, TELEMETRY.md,\n  FAILURE-MODES.md (the one shared pool), the virtual-keys how-to, ARCHITECTURE.md, changelog, the round-5 report note,\n  BENCHMARKS.md record, DECISIONS (the owner's four answers: 2c in three\n  commits, single fused EVALs instead of pipelines, concurrency check first,\n  a budget refusal keeps today's behaviour), LOGS.\n\nVerification: red first, then green; 24 one-at-a-time mutants all caught (two\nfirst tripped the compiler and were re-run compile-safe, one survived a\ntautological test until a test pinned the explicit values, and the Docker\nones were re-run with green baselines and real failure text);\ngofmt, vet, golangci-lint, go-arch-lint; the three stores through Docker under\n-race; the whole non-Docker suite; compat module; check-doc-paths; lychee; a\nlive run of the real recipe (S1a/S1r/S4) at 5.0; review lanes as recorded in\ndocs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-23T11:06:44Z",
          "url": "https://github.com/kelvran/gateway/commit/96915141ab7f232ff26f650aaf5960db7d1f8393"
        },
        "date": 1793182713385,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.343831,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.374709,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.365133,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.925938,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.851507,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.88593,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 567.138824,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 572.59068,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 575.243848,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.847515,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.059025,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.603759,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.373973,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.577999,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.554568,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.462922,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.91599,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.021671,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5.000663349917081,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.832399,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.673665,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.247318,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "96915141ab7f232ff26f650aaf5960db7d1f8393",
          "message": "refactor(redis): one go-redis client for the rate limiter, the budget and the ledger when they share a Redis, and the request builders their Redis paths use (round-5 item 10 phase 2c-1)\n\nPhase 2c reaches the report's 2.0 round trips by fusing the pre-call scripts\ninto one EVAL and the post-call scripts into another, which needs ONE client\nunder the three stores. This first commit lays that groundwork without\nchanging what a request does: it still costs 5.0 round trips.\n\n- cmd/gateway: when rate_limit.redis_addr and budget.redis_addr name the same\n  Redis (same address, username, resolved password, TLS; the ledger follows\n  the budget) openSharedRedis builds ONE client with exactly ONE hook labelled\n  \"shared\" (go-redis appends hooks, so one per store would count every command\n  three times). The match is conservative: two spellings of one host keep a\n  client per store and their own labels. sharedRedis hands each store a\n  release; the client closes when the last one is released, so Pipeline.Close\n  closes it once without an ErrClosed.\n- redislimiter / redisbudget / redisledger: NewOn constructors over a client\n  somebody else owns, with a closeFn (client.Close for Open, the release for\n  NewOn); Open is unchanged for callers.\n- Request builders and result mappers extracted from the paths that used them,\n  which now call them: ratelimit.KeyLimiter.PlanAdmit / PlanSettle and the\n  package-level ratelimit.MapAdmission; budget.PlanReserve / MapReservation / PlanReconcile and\n  Tracker.NoteAdjustFailure; redisledger.Store.PlanRecord; the dataplane's\n  ledgerEntry / noteLedgerFailure. A fused path reuses them instead of\n  copying the arithmetic.\n- tests: shared_redis_test.go (the match table, eligibility from config, the\n  refcounted close, one count per command under \"shared\", and two real-Redis\n  integration tests: 20 round trips over four billable requests all under\n  \"shared\" and the pool's connections gone from the server after\n  Pipeline.Close, and per-store labels unchanged when the addresses differ), NewOn\n  tests in all three stores, table tests for every extracted function.\n- docs: config.md, config.example.yaml, metrics-and-logs.md, TELEMETRY.md,\n  FAILURE-MODES.md (the one shared pool), the virtual-keys how-to, ARCHITECTURE.md, changelog, the round-5 report note,\n  BENCHMARKS.md record, DECISIONS (the owner's four answers: 2c in three\n  commits, single fused EVALs instead of pipelines, concurrency check first,\n  a budget refusal keeps today's behaviour), LOGS.\n\nVerification: red first, then green; 24 one-at-a-time mutants all caught (two\nfirst tripped the compiler and were re-run compile-safe, one survived a\ntautological test until a test pinned the explicit values, and the Docker\nones were re-run with green baselines and real failure text);\ngofmt, vet, golangci-lint, go-arch-lint; the three stores through Docker under\n-race; the whole non-Docker suite; compat module; check-doc-paths; lychee; a\nlive run of the real recipe (S1a/S1r/S4) at 5.0; review lanes as recorded in\ndocs/agents/LOGS.md.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-23T11:06:44Z",
          "url": "https://github.com/kelvran/gateway/commit/96915141ab7f232ff26f650aaf5960db7d1f8393"
        },
        "date": 1793270522717,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.191197,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.266939,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.218381,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.85033,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.975545,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.738943,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.779544,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.168381,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.009379,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.789123,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.98258,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.474659,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.315695,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.522694,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.473605,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.099041,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.419463,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.31098,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 5,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 5,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.540591,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.315758,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.774581,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 5,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 5,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "25eb674e71362d2a435ffb900c7f2950c7eb4efc",
          "message": "perf(redis): one Redis command for a request's budget, token and ledger settlement over the shared client -- 5.0 -> 3.0 round trips per billable request (round-5 item 10 phase 2c-2)\n\nPhase 2c-1 put the rate limiter, the budget and the ledger on one go-redis\nclient. A billable request still cost 5.0 round trips: the gate and the budget\nreserve before the call, the budget adjust, the token settlement and the ledger\nrecord after it. The three post-call writes do not depend on each other (the\nonly reply anything reads is the budget's spend, for the threshold checks), so\nover the shared client they now travel as ONE EVAL: 3.0.\n\n- internal/redisfused (new): the script is generated from the three stores' own\n  exported Lua constants inside a fixed layout of 8 keys and 26 arguments with a\n  three-flag header, each part's keys and arguments coming from that store's\n  own planner (PlanAdjust, PlanSettleTokens, PlanRecord) and the stores'\n  placeholder keys filling the slots of a part the call does not run, so it\n  cannot drift from the standalone scripts. Each part runs under pcall and\n  reports its own status, so a part that raises (a key of the wrong type, a\n  corrupt counter) stops neither of the others; server-level errors (READONLY,\n  MISCONF, NOREPLICAS, OOM, LOADING, MASTERDOWN, CLUSTERDOWN, TRYAGAIN) are\n  re-raised so go-redis sees them as it would from a standalone script. The\n  ledger runs last. A failed call is never retried on the standalone scripts:\n  an error cannot prove nothing was applied.\n- The stores export their Lua constants and request planners; Adjust,\n  SettleTokens and Record now send what their planners return.\n- dataplane: Config.Fused (an interface), refused by NewPipeline over a\n  limiter or tracker that is not Redis-backed; finalize reads the attribution\n  once and calls settleFused, which gates each part and attributes each part's\n  failure exactly as before (budget_redis_backend_unavailable and the skipped\n  threshold checks, ledger_record_failed, a silent token part). Embeddings,\n  mid-stream top-ups, the alert marks and separate-address mode keep the\n  standalone scripts.\n- cmd/gateway: newFusedSettler builds the settler only over the shared client,\n  with a hold of its own so Pipeline.Close cannot close the client under it.\n- Not changed: go-redis's default MaxRetries. A retry after a lost reply\n  applies the whole settlement twice, as it applied each script before\n  (characterized by a test); the setting is client-wide and this phase did not\n  evaluate it for the pre-call scripts. An idempotency key inside the scripts\n  is deferred to phase 2c-3.\n- Real-Redis tests gained a guarded override, KELVRAN_TEST_REDIS_ADDR, for a\n  scratch server (loopback, a plain port other than 6379); CI keeps its\n  containers. A review lane found the first version of the helper could fall\n  through to go-redis's default localhost:6379 after a failed container start;\n  it now fails closed on every call and the guard is tested.\n\nMeasured: the real recipe reads 3.0 Redis round trips per request on S1r and\nS4 (3 015 requests each, no errors, no failure line), the budget, token\nhistory and ledger counts agree exactly in Redis, 12 round trips over four\nrequests where there were 20, a cache hit 3 where separate clients take 4.\n\nVerification: ~75 differential scenarios and a seeded random walk against the\nthree standalone scripts on a real Redis 8.6.2; the three stores' own suites\nagainst it; 52 one-at-a-time mutants (50 caught by a failing test, one stopped\nby the compile-time layout assertion, one no-op control); gofmt, vet,\ngolangci-lint, go-arch-lint, the whole non-Docker -race suite, compat,\ncheck-doc-paths, lychee; two read-only review rounds with a skeptic per finding\n(see docs/agents/LOGS.md). CI runs the Redis-backed tests on redis:7-alpine.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-30T00:14:10Z",
          "url": "https://github.com/kelvran/gateway/commit/25eb674e71362d2a435ffb900c7f2950c7eb4efc"
        },
        "date": 1793357050432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.386316,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.476197,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.486422,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.968103,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.973765,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.795525,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 567.652281,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 573.64986,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.274414,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.87116,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.186261,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.582396,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.372275,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.591374,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.53475,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.107334,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.457431,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.655393,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.502199,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.252522,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.682237,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "25eb674e71362d2a435ffb900c7f2950c7eb4efc",
          "message": "perf(redis): one Redis command for a request's budget, token and ledger settlement over the shared client -- 5.0 -> 3.0 round trips per billable request (round-5 item 10 phase 2c-2)\n\nPhase 2c-1 put the rate limiter, the budget and the ledger on one go-redis\nclient. A billable request still cost 5.0 round trips: the gate and the budget\nreserve before the call, the budget adjust, the token settlement and the ledger\nrecord after it. The three post-call writes do not depend on each other (the\nonly reply anything reads is the budget's spend, for the threshold checks), so\nover the shared client they now travel as ONE EVAL: 3.0.\n\n- internal/redisfused (new): the script is generated from the three stores' own\n  exported Lua constants inside a fixed layout of 8 keys and 26 arguments with a\n  three-flag header, each part's keys and arguments coming from that store's\n  own planner (PlanAdjust, PlanSettleTokens, PlanRecord) and the stores'\n  placeholder keys filling the slots of a part the call does not run, so it\n  cannot drift from the standalone scripts. Each part runs under pcall and\n  reports its own status, so a part that raises (a key of the wrong type, a\n  corrupt counter) stops neither of the others; server-level errors (READONLY,\n  MISCONF, NOREPLICAS, OOM, LOADING, MASTERDOWN, CLUSTERDOWN, TRYAGAIN) are\n  re-raised so go-redis sees them as it would from a standalone script. The\n  ledger runs last. A failed call is never retried on the standalone scripts:\n  an error cannot prove nothing was applied.\n- The stores export their Lua constants and request planners; Adjust,\n  SettleTokens and Record now send what their planners return.\n- dataplane: Config.Fused (an interface), refused by NewPipeline over a\n  limiter or tracker that is not Redis-backed; finalize reads the attribution\n  once and calls settleFused, which gates each part and attributes each part's\n  failure exactly as before (budget_redis_backend_unavailable and the skipped\n  threshold checks, ledger_record_failed, a silent token part). Embeddings,\n  mid-stream top-ups, the alert marks and separate-address mode keep the\n  standalone scripts.\n- cmd/gateway: newFusedSettler builds the settler only over the shared client,\n  with a hold of its own so Pipeline.Close cannot close the client under it.\n- Not changed: go-redis's default MaxRetries. A retry after a lost reply\n  applies the whole settlement twice, as it applied each script before\n  (characterized by a test); the setting is client-wide and this phase did not\n  evaluate it for the pre-call scripts. An idempotency key inside the scripts\n  is deferred to phase 2c-3.\n- Real-Redis tests gained a guarded override, KELVRAN_TEST_REDIS_ADDR, for a\n  scratch server (loopback, a plain port other than 6379); CI keeps its\n  containers. A review lane found the first version of the helper could fall\n  through to go-redis's default localhost:6379 after a failed container start;\n  it now fails closed on every call and the guard is tested.\n\nMeasured: the real recipe reads 3.0 Redis round trips per request on S1r and\nS4 (3 015 requests each, no errors, no failure line), the budget, token\nhistory and ledger counts agree exactly in Redis, 12 round trips over four\nrequests where there were 20, a cache hit 3 where separate clients take 4.\n\nVerification: ~75 differential scenarios and a seeded random walk against the\nthree standalone scripts on a real Redis 8.6.2; the three stores' own suites\nagainst it; 52 one-at-a-time mutants (50 caught by a failing test, one stopped\nby the compile-time layout assertion, one no-op control); gofmt, vet,\ngolangci-lint, go-arch-lint, the whole non-Docker -race suite, compat,\ncheck-doc-paths, lychee; two read-only review rounds with a skeptic per finding\n(see docs/agents/LOGS.md). CI runs the Redis-backed tests on redis:7-alpine.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-30T00:14:10Z",
          "url": "https://github.com/kelvran/gateway/commit/25eb674e71362d2a435ffb900c7f2950c7eb4efc"
        },
        "date": 1793441425709,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.540803,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.846166,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.095944,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.151686,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.303903,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.379917,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.286136,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.207908,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.173228,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.018409,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.328727,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.682688,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.380325,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.600717,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.699417,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.248774,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.760216,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.076275,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.650234,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.489333,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.995038,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "25eb674e71362d2a435ffb900c7f2950c7eb4efc",
          "message": "perf(redis): one Redis command for a request's budget, token and ledger settlement over the shared client -- 5.0 -> 3.0 round trips per billable request (round-5 item 10 phase 2c-2)\n\nPhase 2c-1 put the rate limiter, the budget and the ledger on one go-redis\nclient. A billable request still cost 5.0 round trips: the gate and the budget\nreserve before the call, the budget adjust, the token settlement and the ledger\nrecord after it. The three post-call writes do not depend on each other (the\nonly reply anything reads is the budget's spend, for the threshold checks), so\nover the shared client they now travel as ONE EVAL: 3.0.\n\n- internal/redisfused (new): the script is generated from the three stores' own\n  exported Lua constants inside a fixed layout of 8 keys and 26 arguments with a\n  three-flag header, each part's keys and arguments coming from that store's\n  own planner (PlanAdjust, PlanSettleTokens, PlanRecord) and the stores'\n  placeholder keys filling the slots of a part the call does not run, so it\n  cannot drift from the standalone scripts. Each part runs under pcall and\n  reports its own status, so a part that raises (a key of the wrong type, a\n  corrupt counter) stops neither of the others; server-level errors (READONLY,\n  MISCONF, NOREPLICAS, OOM, LOADING, MASTERDOWN, CLUSTERDOWN, TRYAGAIN) are\n  re-raised so go-redis sees them as it would from a standalone script. The\n  ledger runs last. A failed call is never retried on the standalone scripts:\n  an error cannot prove nothing was applied.\n- The stores export their Lua constants and request planners; Adjust,\n  SettleTokens and Record now send what their planners return.\n- dataplane: Config.Fused (an interface), refused by NewPipeline over a\n  limiter or tracker that is not Redis-backed; finalize reads the attribution\n  once and calls settleFused, which gates each part and attributes each part's\n  failure exactly as before (budget_redis_backend_unavailable and the skipped\n  threshold checks, ledger_record_failed, a silent token part). Embeddings,\n  mid-stream top-ups, the alert marks and separate-address mode keep the\n  standalone scripts.\n- cmd/gateway: newFusedSettler builds the settler only over the shared client,\n  with a hold of its own so Pipeline.Close cannot close the client under it.\n- Not changed: go-redis's default MaxRetries. A retry after a lost reply\n  applies the whole settlement twice, as it applied each script before\n  (characterized by a test); the setting is client-wide and this phase did not\n  evaluate it for the pre-call scripts. An idempotency key inside the scripts\n  is deferred to phase 2c-3.\n- Real-Redis tests gained a guarded override, KELVRAN_TEST_REDIS_ADDR, for a\n  scratch server (loopback, a plain port other than 6379); CI keeps its\n  containers. A review lane found the first version of the helper could fall\n  through to go-redis's default localhost:6379 after a failed container start;\n  it now fails closed on every call and the guard is tested.\n\nMeasured: the real recipe reads 3.0 Redis round trips per request on S1r and\nS4 (3 015 requests each, no errors, no failure line), the budget, token\nhistory and ledger counts agree exactly in Redis, 12 round trips over four\nrequests where there were 20, a cache hit 3 where separate clients take 4.\n\nVerification: ~75 differential scenarios and a seeded random walk against the\nthree standalone scripts on a real Redis 8.6.2; the three stores' own suites\nagainst it; 52 one-at-a-time mutants (50 caught by a failing test, one stopped\nby the compile-time layout assertion, one no-op control); gofmt, vet,\ngolangci-lint, go-arch-lint, the whole non-Docker -race suite, compat,\ncheck-doc-paths, lychee; two read-only review rounds with a skeptic per finding\n(see docs/agents/LOGS.md). CI runs the Redis-backed tests on redis:7-alpine.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-30T00:14:10Z",
          "url": "https://github.com/kelvran/gateway/commit/25eb674e71362d2a435ffb900c7f2950c7eb4efc"
        },
        "date": 1793530855463,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.782884,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.446624,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.740596,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.523829,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.087259,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.168646,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.918177,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.886232,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.344428,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.247272,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.696718,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.599268,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.406205,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.637278,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.671948,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.588462,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.518829,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.706218,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.834075,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.813997,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.49682,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "25eb674e71362d2a435ffb900c7f2950c7eb4efc",
          "message": "perf(redis): one Redis command for a request's budget, token and ledger settlement over the shared client -- 5.0 -> 3.0 round trips per billable request (round-5 item 10 phase 2c-2)\n\nPhase 2c-1 put the rate limiter, the budget and the ledger on one go-redis\nclient. A billable request still cost 5.0 round trips: the gate and the budget\nreserve before the call, the budget adjust, the token settlement and the ledger\nrecord after it. The three post-call writes do not depend on each other (the\nonly reply anything reads is the budget's spend, for the threshold checks), so\nover the shared client they now travel as ONE EVAL: 3.0.\n\n- internal/redisfused (new): the script is generated from the three stores' own\n  exported Lua constants inside a fixed layout of 8 keys and 26 arguments with a\n  three-flag header, each part's keys and arguments coming from that store's\n  own planner (PlanAdjust, PlanSettleTokens, PlanRecord) and the stores'\n  placeholder keys filling the slots of a part the call does not run, so it\n  cannot drift from the standalone scripts. Each part runs under pcall and\n  reports its own status, so a part that raises (a key of the wrong type, a\n  corrupt counter) stops neither of the others; server-level errors (READONLY,\n  MISCONF, NOREPLICAS, OOM, LOADING, MASTERDOWN, CLUSTERDOWN, TRYAGAIN) are\n  re-raised so go-redis sees them as it would from a standalone script. The\n  ledger runs last. A failed call is never retried on the standalone scripts:\n  an error cannot prove nothing was applied.\n- The stores export their Lua constants and request planners; Adjust,\n  SettleTokens and Record now send what their planners return.\n- dataplane: Config.Fused (an interface), refused by NewPipeline over a\n  limiter or tracker that is not Redis-backed; finalize reads the attribution\n  once and calls settleFused, which gates each part and attributes each part's\n  failure exactly as before (budget_redis_backend_unavailable and the skipped\n  threshold checks, ledger_record_failed, a silent token part). Embeddings,\n  mid-stream top-ups, the alert marks and separate-address mode keep the\n  standalone scripts.\n- cmd/gateway: newFusedSettler builds the settler only over the shared client,\n  with a hold of its own so Pipeline.Close cannot close the client under it.\n- Not changed: go-redis's default MaxRetries. A retry after a lost reply\n  applies the whole settlement twice, as it applied each script before\n  (characterized by a test); the setting is client-wide and this phase did not\n  evaluate it for the pre-call scripts. An idempotency key inside the scripts\n  is deferred to phase 2c-3.\n- Real-Redis tests gained a guarded override, KELVRAN_TEST_REDIS_ADDR, for a\n  scratch server (loopback, a plain port other than 6379); CI keeps its\n  containers. A review lane found the first version of the helper could fall\n  through to go-redis's default localhost:6379 after a failed container start;\n  it now fails closed on every call and the guard is tested.\n\nMeasured: the real recipe reads 3.0 Redis round trips per request on S1r and\nS4 (3 015 requests each, no errors, no failure line), the budget, token\nhistory and ledger counts agree exactly in Redis, 12 round trips over four\nrequests where there were 20, a cache hit 3 where separate clients take 4.\n\nVerification: ~75 differential scenarios and a seeded random walk against the\nthree standalone scripts on a real Redis 8.6.2; the three stores' own suites\nagainst it; 52 one-at-a-time mutants (50 caught by a failing test, one stopped\nby the compile-time layout assertion, one no-op control); gofmt, vet,\ngolangci-lint, go-arch-lint, the whole non-Docker -race suite, compat,\ncheck-doc-paths, lychee; two read-only review rounds with a skeptic per finding\n(see docs/agents/LOGS.md). CI runs the Redis-backed tests on redis:7-alpine.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-30T00:14:10Z",
          "url": "https://github.com/kelvran/gateway/commit/25eb674e71362d2a435ffb900c7f2950c7eb4efc"
        },
        "date": 1793620754042,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.592414,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.018062,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.235521,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.350117,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.812837,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.813896,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.058327,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.457151,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.328932,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.805215,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.562764,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.474209,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.302437,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.558586,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.465406,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.733634,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.951505,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.954607,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0019900497512437,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.002985074626866,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.129028,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.730235,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.025812,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "25eb674e71362d2a435ffb900c7f2950c7eb4efc",
          "message": "perf(redis): one Redis command for a request's budget, token and ledger settlement over the shared client -- 5.0 -> 3.0 round trips per billable request (round-5 item 10 phase 2c-2)\n\nPhase 2c-1 put the rate limiter, the budget and the ledger on one go-redis\nclient. A billable request still cost 5.0 round trips: the gate and the budget\nreserve before the call, the budget adjust, the token settlement and the ledger\nrecord after it. The three post-call writes do not depend on each other (the\nonly reply anything reads is the budget's spend, for the threshold checks), so\nover the shared client they now travel as ONE EVAL: 3.0.\n\n- internal/redisfused (new): the script is generated from the three stores' own\n  exported Lua constants inside a fixed layout of 8 keys and 26 arguments with a\n  three-flag header, each part's keys and arguments coming from that store's\n  own planner (PlanAdjust, PlanSettleTokens, PlanRecord) and the stores'\n  placeholder keys filling the slots of a part the call does not run, so it\n  cannot drift from the standalone scripts. Each part runs under pcall and\n  reports its own status, so a part that raises (a key of the wrong type, a\n  corrupt counter) stops neither of the others; server-level errors (READONLY,\n  MISCONF, NOREPLICAS, OOM, LOADING, MASTERDOWN, CLUSTERDOWN, TRYAGAIN) are\n  re-raised so go-redis sees them as it would from a standalone script. The\n  ledger runs last. A failed call is never retried on the standalone scripts:\n  an error cannot prove nothing was applied.\n- The stores export their Lua constants and request planners; Adjust,\n  SettleTokens and Record now send what their planners return.\n- dataplane: Config.Fused (an interface), refused by NewPipeline over a\n  limiter or tracker that is not Redis-backed; finalize reads the attribution\n  once and calls settleFused, which gates each part and attributes each part's\n  failure exactly as before (budget_redis_backend_unavailable and the skipped\n  threshold checks, ledger_record_failed, a silent token part). Embeddings,\n  mid-stream top-ups, the alert marks and separate-address mode keep the\n  standalone scripts.\n- cmd/gateway: newFusedSettler builds the settler only over the shared client,\n  with a hold of its own so Pipeline.Close cannot close the client under it.\n- Not changed: go-redis's default MaxRetries. A retry after a lost reply\n  applies the whole settlement twice, as it applied each script before\n  (characterized by a test); the setting is client-wide and this phase did not\n  evaluate it for the pre-call scripts. An idempotency key inside the scripts\n  is deferred to phase 2c-3.\n- Real-Redis tests gained a guarded override, KELVRAN_TEST_REDIS_ADDR, for a\n  scratch server (loopback, a plain port other than 6379); CI keeps its\n  containers. A review lane found the first version of the helper could fall\n  through to go-redis's default localhost:6379 after a failed container start;\n  it now fails closed on every call and the guard is tested.\n\nMeasured: the real recipe reads 3.0 Redis round trips per request on S1r and\nS4 (3 015 requests each, no errors, no failure line), the budget, token\nhistory and ledger counts agree exactly in Redis, 12 round trips over four\nrequests where there were 20, a cache hit 3 where separate clients take 4.\n\nVerification: ~75 differential scenarios and a seeded random walk against the\nthree standalone scripts on a real Redis 8.6.2; the three stores' own suites\nagainst it; 52 one-at-a-time mutants (50 caught by a failing test, one stopped\nby the compile-time layout assertion, one no-op control); gofmt, vet,\ngolangci-lint, go-arch-lint, the whole non-Docker -race suite, compat,\ncheck-doc-paths, lychee; two read-only review rounds with a skeptic per finding\n(see docs/agents/LOGS.md). CI runs the Redis-backed tests on redis:7-alpine.\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-30T00:14:10Z",
          "url": "https://github.com/kelvran/gateway/commit/25eb674e71362d2a435ffb900c7f2950c7eb4efc"
        },
        "date": 1793705777194,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.660501,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.207489,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.63233,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.051675,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.028896,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.995575,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 567.295138,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 573.058177,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 575.478306,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.033554,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.677604,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.534147,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.387269,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.662509,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.676655,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.23169,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.077957,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.672725,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.671087,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.481536,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.007773,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1793793064261,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.622117,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.478096,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.600163,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.468568,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.320497,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.42736,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 571.234173,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.980468,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.06461,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.429602,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.462591,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.616151,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.386005,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.705036,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.678485,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.261761,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.989891,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.355404,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0013266998341623,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.0019900497512437,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.785834,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.794018,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.419333,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1793879359066,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 2.148185,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.944303,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.481118,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.698754,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.436088,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 206.042329,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.304958,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.168867,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.434456,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.533303,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.525666,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.801558,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.532637,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.797911,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.945426,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.958641,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.287441,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.865479,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.218286,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.248419,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.181613,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0013266998341623,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.0019900497512437,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1793965619623,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.637286,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.312509,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.186139,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.035281,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.476927,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.76327,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.44083,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.307469,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.76548,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.739158,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.803606,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.373519,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.201164,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.37882,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.107715,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.137161,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.329957,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.007663,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.607786,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.310122,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 52.919142,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794048848522,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.807079,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.534597,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.989991,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.37172,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.0281,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.205437,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.334534,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 579.146163,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 582.070395,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.228048,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.83661,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.585317,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.405852,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.662088,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.68224,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.676563,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.627441,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.36622,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0039800995024875,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.005970149253731,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.938056,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.91328,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.519949,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794135716536,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.843864,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.483583,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.856563,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.399195,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.841031,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.168694,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 571.426751,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.802859,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.835032,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.167429,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.89746,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.565048,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.450638,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.724238,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.805789,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.527517,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.441938,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.187971,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.027309,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.94368,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.578331,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794227375840,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.467668,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.83533,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.155583,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.271495,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.609547,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.569224,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.805106,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.176225,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.469691,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.014719,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.271883,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.617393,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.402556,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.684269,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.686928,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.518296,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.408276,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.888004,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.774281,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.616024,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.179404,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794312210248,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 0.741797,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.249788,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 1.898066,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.371974,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.137886,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.080007,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.381741,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.396379,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.30726,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.312723,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 52.941487,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.296368,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.204561,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.408181,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.045814,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.127341,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 1.816314,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 2.698217,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0013266998341623,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.0019900497512437,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.693068,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.482076,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.28201,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794397292083,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.449229,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.231546,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.42015,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.916456,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.139281,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.856059,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.158256,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.594121,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.391234,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.359039,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.001647,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.360893,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.219242,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.503337,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.427286,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.277628,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.39247,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.69534,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0013266998341623,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.0019900497512437,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.186538,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.298735,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.143304,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794485207320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.403678,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.664015,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.810936,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.980614,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.926223,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.834197,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.114063,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.79837,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.68469,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.928214,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.896861,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.655871,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.374406,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.576305,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.657638,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.106037,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.39499,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.73325,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.562057,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.317779,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.842816,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794570635494,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.221682,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.243549,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.216926,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.827471,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.815753,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.611872,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.864137,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.783447,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.343819,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.661602,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.760015,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.505136,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.308346,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.593615,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.495325,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.764508,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.989403,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.010551,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.547431,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.476945,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.127325,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0013266998341623,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.0019900497512437,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794654729715,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.937505,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 4.09458,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.831159,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.721265,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.385051,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.704331,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.046881,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 579.347646,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.767686,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.256206,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.355867,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.575639,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.358585,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.654782,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.744252,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.704358,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.71421,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.78305,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.257276,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.217402,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.124097,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794743164660,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.626408,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.251203,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.451275,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.20159,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.536145,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.658538,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.74856,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.097415,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.262373,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.177104,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.988307,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.68014,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.399773,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.672362,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.77573,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.446672,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.252839,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.646149,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.830657,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.747663,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.357058,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794831887430,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.559337,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.01013,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.480854,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.265408,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.743663,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.78221,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.683479,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.72635,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 582.410738,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.947787,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.066906,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.55238,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.332041,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.594972,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.647651,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.190052,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.947158,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.42334,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.677499,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.515646,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.003951,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1794919508457,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.812511,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 4.185916,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.74978,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.465184,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.069943,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.181475,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.812506,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.778406,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.664421,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.153167,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.629848,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.735634,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.402858,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.699047,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.769722,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.322852,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.961064,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.103951,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.042004,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.095306,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.603186,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795005392359,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.59303,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.472026,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.926435,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.253494,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.642308,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.802653,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.103915,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.159342,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.920963,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.046644,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.905375,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.66042,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.380965,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.63351,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.656553,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.284486,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.933463,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.363492,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.850229,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.764716,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.465801,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795091229907,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 2.133938,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 4.223501,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 6.174844,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.929399,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.790878,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.997702,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.878762,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.583208,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.914193,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.724271,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.934847,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.779338,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.475494,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.827898,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.969276,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 3.059115,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.246222,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.725759,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.271271,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.579552,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.210281,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795177682722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.481102,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.974372,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.315758,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.039248,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.297386,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.151125,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.801677,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.363113,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.0857,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.963522,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.471631,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.546179,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.313141,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.566694,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.512078,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.993336,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.610023,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.657758,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0039800995024875,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.005970149253731,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.401262,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.3025,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.960428,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795262505979,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.398179,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.472295,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.611759,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.0039,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.092192,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.125583,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.657113,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.477139,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.653057,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.956148,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.330404,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.642472,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.369134,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.545536,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.645737,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.110346,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.645232,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.951079,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.584615,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.43216,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.904461,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795349761018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.824384,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.330391,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.463004,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.340513,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.008519,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.155076,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.388182,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.973246,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.866621,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.299248,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.901303,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.770454,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.460151,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.74272,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.933576,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.695359,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.742204,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.135087,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.063248,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.181039,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.876447,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795442355170,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 0.755349,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.364199,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.066461,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.388228,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.156095,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.022226,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.335999,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.660461,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.246545,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.311318,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 52.750586,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.275255,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.204419,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.388757,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.136294,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.174753,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 1.959456,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.412377,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.625185,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.26995,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 52.743171,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795530728444,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.107349,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.94216,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.627398,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.72602,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.527371,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.092382,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 574.669496,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 579.47131,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.301669,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.598819,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.188913,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.464158,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.302016,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.48159,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.507514,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.650374,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.729751,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.078465,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.148847,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.870113,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.182491,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795614641554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.117158,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.985117,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.660657,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.713154,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.541569,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.101322,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 574.153065,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 579.530142,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.46187,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.641308,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.10223,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.453318,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.303178,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.476239,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.438956,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.660791,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.699773,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.50169,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.122254,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.784214,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.134392,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795699821441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.117514,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.947438,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.578824,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.717839,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.476189,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.027319,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.135237,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.881044,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.442626,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.510316,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.052938,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.399583,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.298866,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.520765,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.291186,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.616389,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.480148,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.223232,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.98287,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.599651,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 52.923883,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795786021169,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 0.784795,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.412555,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 1.953342,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.423595,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.305618,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.223918,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.170755,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.657599,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.281303,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.245633,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 52.402513,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.263798,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.223031,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.563824,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.411856,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.692271,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.582357,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.928152,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.186764,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.251855,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.866447,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795869695679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.846703,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.631882,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.798229,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.353311,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.794989,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.050677,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 571.485581,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.037794,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.286625,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.090538,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.399745,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.648556,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.427552,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.69985,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.741068,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.445777,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.244811,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.54052,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.717601,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.524865,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.034094,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1795956899169,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 0.782389,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.483033,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.430725,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.370697,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.013606,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 202.701207,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.699164,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.149013,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.211689,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.305587,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 52.853658,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.311315,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.216255,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.499963,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.209727,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.251585,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.368989,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.905102,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0013266998341623,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.0019900497512437,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.821324,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.638136,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.195444,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796050265032,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.097112,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.92271,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.647575,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.7035,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.437897,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.15059,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.087586,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.200941,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.633462,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.519332,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 52.991158,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.415678,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.29981,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.503637,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.378284,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.70416,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.904672,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.860775,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.232848,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.02125,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.439271,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796163106984,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.117048,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.955195,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.988538,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.750378,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.529773,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.285182,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 571.465365,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.552273,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.465221,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.559891,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.269228,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.387653,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.308829,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.534147,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.538513,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.620256,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.580835,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.294678,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.017227,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.669589,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.031834,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796268333746,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.128661,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.039489,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.710145,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.743322,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.638351,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.400186,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.800057,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 579.952173,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 582.330709,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.712826,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.057571,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.488133,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.306416,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.581937,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.503366,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.78563,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.048928,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.093037,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.231914,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.884301,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.314219,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796360378720,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.860944,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.652504,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.097308,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.526621,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.174728,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.401253,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.009926,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.360648,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.46655,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.291376,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.451035,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.840536,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.439825,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.742091,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.818495,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.259118,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.075148,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.37271,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.576771,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.506653,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.077246,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796475248626,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.867202,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.691656,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.086365,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.425827,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.977518,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.998753,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.754187,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.602069,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.015868,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.153246,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.643544,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.467589,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.475778,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.828539,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.928973,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.524673,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.425038,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.747604,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.715832,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.745263,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.162779,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796561545837,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.141821,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.177312,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.906339,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.763726,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.772622,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.464842,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.612241,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.43536,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.067059,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.649836,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.377045,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.422087,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.299461,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.515104,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.408301,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.675853,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.762258,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.688759,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.1871,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.899595,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.416792,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0039800995024875,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.005970149253731,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796654165936,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.314499,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.593064,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.558421,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.961089,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.114667,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.879375,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.577689,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.080782,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.399627,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.906238,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.302917,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.550831,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.367585,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.630132,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.621451,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.992718,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.294739,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.256045,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.383598,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.126895,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.624551,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796742555355,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.754566,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.546328,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.560473,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.770441,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.801588,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.892954,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.734166,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.525623,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.645357,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.187779,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.676677,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.537161,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.257206,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.644006,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.369816,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.579618,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.871176,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.05866,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.302044,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.516166,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.507255,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796837857912,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 2.046268,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.966882,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.844938,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.631849,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.433787,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.90321,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.123658,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.798137,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 583.013591,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.387203,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.714043,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 12.039493,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.535512,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.899197,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.95672,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.939072,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.214894,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.770297,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.126896,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.164467,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.113767,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1796929846440,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 0.787571,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.494794,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.316913,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.411409,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.368306,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.138575,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.876437,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.959193,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.286676,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.666266,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.581375,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.482567,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.416595,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.653163,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.685668,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.458188,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.669755,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 7.802293,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.694306,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.740426,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.213516,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797020770589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.465794,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.957441,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.506338,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.082991,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.326572,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.249856,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.974693,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.775091,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.348233,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.832723,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.982484,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.446788,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.344518,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.617221,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.712072,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.775565,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.874974,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.908173,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.353057,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.186435,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.670288,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797102891432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.309849,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.615844,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.553451,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.011092,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.251848,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.933631,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.714665,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.986097,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.766332,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.983251,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.368806,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.505106,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.319351,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.557715,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.585449,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.964424,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.554765,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.559468,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.441119,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.290799,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.797754,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797187661837,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.615588,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.418337,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.839798,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.267318,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.725078,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.918621,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 567.775534,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.992776,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.926894,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.161423,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.042647,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.46121,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.421649,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.737368,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.827454,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.398376,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.452367,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.26782,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.776253,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.752686,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.271027,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797279674862,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.143853,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.075785,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.96854,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.768048,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.56128,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.185077,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 571.441683,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.846054,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.682201,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.572055,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.189309,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.409279,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.306233,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.532239,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.562347,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.630431,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.567819,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.388599,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.061564,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.706897,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.030225,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797379349555,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.36657,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.432021,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.579601,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.020669,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.220611,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.163595,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.724101,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.404111,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.637382,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.021702,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.537968,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.668916,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.399562,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.694784,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.677753,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.108163,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.453675,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.492678,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.525519,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.364721,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.870329,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797433441847,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.995941,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.833142,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.36768,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.659589,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.292616,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.81368,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.865529,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.640122,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.514582,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.408792,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.287527,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.626798,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.471435,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.727261,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.922671,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.687577,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.887541,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.65312,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.996033,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.96181,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.477592,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797504433288,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.235451,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.518808,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.783676,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.805766,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.718422,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.488027,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.766611,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.758875,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.569697,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.762153,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.738742,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.509471,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.309242,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.527555,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.444088,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.749541,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.97929,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.806771,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.272367,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.0632,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.482382,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797589093914,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.075731,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.87996,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.649602,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.726509,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.458767,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.021231,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.047055,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.93819,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.816203,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.530261,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.05039,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.420538,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.293622,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.510032,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.353566,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.566867,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.484635,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.094663,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.966847,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.576182,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 52.87769,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797673933589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.966072,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.733849,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.149419,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.536993,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.006751,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.243531,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 571.351002,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.035944,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.401307,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.332863,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.038244,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.660309,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.513904,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.793314,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.917861,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.922053,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.24929,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.999084,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.183596,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.106562,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.673496,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797760541917,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.295787,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.312091,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.036001,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.853408,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.773097,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.546343,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.856244,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.38412,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.659722,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.621053,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.515611,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.409376,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.326379,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.551747,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.481014,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.669721,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.665442,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.638869,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.11972,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.803508,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.19853,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797852617505,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.613056,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.338929,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.355986,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.204028,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.023907,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.35635,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.32948,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.83001,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.681316,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.081984,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.466015,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.565499,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.312072,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.562418,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.500571,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.837436,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.437008,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.492663,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.431476,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.322874,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.631033,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.005970149253731,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.008955223880597,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1797937267102,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.50704,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.697829,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.904489,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.093292,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.237513,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.36412,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.139194,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 577.30263,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.947234,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.901274,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.710003,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.54008,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.38965,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.614719,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.590869,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.271982,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.823573,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.106086,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.551588,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.317149,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.856908,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798024169168,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.139725,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.701833,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.523311,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.754232,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.348606,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.099457,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.493656,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.146945,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 579.999519,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.723959,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.779878,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.416725,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.273207,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.619222,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.521895,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.041862,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.674023,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.65029,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.107692,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.159867,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.836612,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798110651064,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.94412,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.762639,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.160867,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.543523,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.228251,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.360934,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.005939,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.42796,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 582.067848,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.299265,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.001205,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.618675,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.460915,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.722048,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.849327,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.732707,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.044888,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.318245,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.993964,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.959982,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.53102,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798197627941,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 0.773893,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.412733,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.275029,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.345809,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 201.966785,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 202.716601,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 571.85857,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.022076,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.587349,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.255533,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 52.44342,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.245319,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.204034,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.375969,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.100817,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.156606,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 1.889964,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.723013,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 51.642651,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.217176,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.04681,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798282218484,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.120075,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 1.992306,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.617459,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.731721,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.586141,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.308237,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 574.201139,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 579.16956,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 581.635456,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.595243,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.208019,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.445267,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.304841,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.489137,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.493593,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.666729,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 2.599371,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 3.509525,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.107756,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 52.775349,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.265213,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798369064734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.622714,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.148222,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.467551,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.234991,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.478835,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.742776,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 572.135558,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.360079,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.608107,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.076719,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 54.498775,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.57362,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.41898,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.673628,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.831535,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.366425,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 4.204229,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.528523,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.64376,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.478342,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.015404,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798462064726,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.418177,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.906847,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.054358,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.958007,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.98045,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.875097,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.614147,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.375488,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 577.238281,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.757495,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.508992,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.4092,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.32802,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.543944,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.610602,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.812104,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.036278,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.091437,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.400266,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.354938,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.909308,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798545535812,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.378339,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.795585,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 4.227217,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.919279,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 202.981027,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.945371,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 569.390209,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 575.989277,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.514137,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.817181,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.697573,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.440971,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.353023,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.556393,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.608874,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.954969,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.243988,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.342714,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.406993,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.128012,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.565131,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798630369550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.166944,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.198273,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 2.931583,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.870806,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.069679,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.888305,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.717681,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 578.195275,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 580.358559,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.732368,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.891773,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.481266,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.312083,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.57126,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.576442,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 1.868228,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.575512,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 5.279794,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.328327,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.260061,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 53.756254,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798718015888,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.27555,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.718512,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.862581,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.041081,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.69172,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 204.815383,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 573.711518,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 579.362225,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 582.952661,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.220625,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 55.294472,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.587368,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.345854,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.624512,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.60664,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.774246,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.033148,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 6.67588,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 5,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.792438,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.610626,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.095135,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798805171620,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.391081,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 2.543197,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 3.620493,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 201.988666,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 203.020445,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 203.917346,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 568.729362,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 574.941313,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.217737,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 51.915672,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 53.972177,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.66741,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.373948,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.592173,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.719505,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.117042,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 3.419649,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 4.489862,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 52.644097,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 53.580554,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 54.18763,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0003316749585407,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.0003316749585407,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "committer": {
            "name": "sairam0424",
            "username": "sairam0424",
            "email": "uggesairam0000@gmail.com"
          },
          "id": "2281e37e60e08f9989d09462d8a02da9dada7239",
          "message": "build(evals): relock pyasn1 0.6.4 -> 0.6.5 -- four advisories had turned the evals job's pip-audit red and skipped its tests\n\nThe evals job runs `pip-audit` before `uv sync` + pytest, the coverage gate,\nthe CI gate smoke test and the regression corpus gate. pip-audit reports\npyasn1 0.6.4 as vulnerable (GHSA-2qm8-x737-gmw5, GHSA-fm9c-5rcf-2q5p,\nGHSA-mm57-4v3p-rchx, GHSA-9m75-vc3g-4x39; all fixed in 0.6.5), so the step\nfails and every step after it is skipped. main was last green on 2026-10-30,\nbefore the advisories landed; any push to main now goes red at that step\nwithout running the evals tests, and the open Dependabot evals PRs inherit the\nsame failing check. The same failure pattern is what 23f183b2 fixed for\ncertifi and opentelemetry-api.\n\npyasn1 is only transitive (google-cloud-storage -> google-auth ->\npyasn1-modules -> pyasn1), so this is a lock-only change: `uv lock\n--upgrade-package pyasn1` moves that one package, not a full upgrade. A\ntomllib comparison of the old and new lock shows 62 packages before and after,\nnone added or removed, and pyasn1 (version, sdist and wheel url/hash) the only\nentry that differs. evals/pyproject.toml is untouched: a direct floor on a\ntransitive package would be a separate decision, and the lock is what CI\naudits.\n\nVerification (the evals job's own steps, run bare in order on Python 3.12\nagainst the changed lock, with evals/uv.lock the only file changed):\n- pip-audit (`uv run --with pip-audit==2.9.0 pip-audit`) failed before with\n  \"Found 4 known vulnerabilities in 1 package\" (exit 1) and passes after with\n  \"No known vulnerabilities found\" (exit 0)\n- scripts/check_versions.py, ruff check, ruff format --check, mypy (28 files),\n  lint-imports (3 kept, 0 broken): all exit 0\n- uv sync + pytest --cov-fail-under=93: 579 passed, 15 skipped, 96.10% covered\n- CI gate smoke test and the regression corpus gate with all thresholds\n  (101/115, every category above its gate): exit 0\n\nNot run locally: the python-coverage-comment-action steps, which only exist on\nGitHub, and the gateway job (no gateway file changed).\n\nSigned-off-by: Sairam Ugge <uggesairam0000@gmail.com>",
          "timestamp": "2026-11-04T10:36:55Z",
          "url": "https://github.com/kelvran/gateway/commit/2281e37e60e08f9989d09462d8a02da9dada7239"
        },
        "date": 1798887885226,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "S1a latency p50",
            "value": 1.71714,
            "unit": "ms"
          },
          {
            "name": "S1a latency p95",
            "value": 3.337819,
            "unit": "ms"
          },
          {
            "name": "S1a latency p99",
            "value": 5.281531,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1a overhead p99",
            "value": 4,
            "unit": "ms"
          },
          {
            "name": "S1a error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1a rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1b latency p50",
            "value": 202.61869,
            "unit": "ms"
          },
          {
            "name": "S1b latency p95",
            "value": 204.103596,
            "unit": "ms"
          },
          {
            "name": "S1b latency p99",
            "value": 205.17421,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1b overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S1b error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1b rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S2 latency p50",
            "value": 570.022523,
            "unit": "ms"
          },
          {
            "name": "S2 latency p95",
            "value": 576.313958,
            "unit": "ms"
          },
          {
            "name": "S2 latency p99",
            "value": 578.889447,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p50",
            "value": 52.76204,
            "unit": "ms"
          },
          {
            "name": "S2 ttft p99",
            "value": 56.105317,
            "unit": "ms"
          },
          {
            "name": "S2 inter-chunk p99",
            "value": 11.884251,
            "unit": "ms"
          },
          {
            "name": "S2 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S2 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S3 latency p50",
            "value": 0.408391,
            "unit": "ms"
          },
          {
            "name": "S3 latency p95",
            "value": 0.790021,
            "unit": "ms"
          },
          {
            "name": "S3 latency p99",
            "value": 201.940562,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p50",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 overhead p99",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "S3 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S3 rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S1r latency p50",
            "value": 2.354178,
            "unit": "ms"
          },
          {
            "name": "S1r latency p95",
            "value": 5.086713,
            "unit": "ms"
          },
          {
            "name": "S1r latency p99",
            "value": 7.450984,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S1r overhead p99",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "S1r redis round trips per request",
            "value": 3.0006633499170814,
            "unit": "rtt/req"
          },
          {
            "name": "S1r redis commands per request",
            "value": 3.000995024875622,
            "unit": "cmd/req"
          },
          {
            "name": "S1r error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S1r rps shortfall",
            "value": 0,
            "unit": "req/s"
          },
          {
            "name": "S4 latency p50",
            "value": 53.18635,
            "unit": "ms"
          },
          {
            "name": "S4 latency p95",
            "value": 54.756973,
            "unit": "ms"
          },
          {
            "name": "S4 latency p99",
            "value": 55.693106,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p50",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "S4 overhead p99",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "S4 redis round trips per request",
            "value": 3.0013266998341623,
            "unit": "rtt/req"
          },
          {
            "name": "S4 redis commands per request",
            "value": 3.0019900497512437,
            "unit": "cmd/req"
          },
          {
            "name": "S4 error rate",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "S4 rps shortfall",
            "value": 0,
            "unit": "req/s"
          }
        ]
      }
    ]
  }
}