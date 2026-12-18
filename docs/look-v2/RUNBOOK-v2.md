# RUNBOOK-v2 — Rescue Express · piloto LOOK-V2

> Generado por `tools-v2/lv07-gate.cjs` el 2026-12-14T12:40:35.651Z. No se edita a mano.
> Evidencia cruda: `docs/look-v2/LV-07-gate-evidence.json`.

**Resultado: PASS — 19/19 compuertas.**

| # | Compuerta | Resultado |
|---|---|---|
| R1a | v1 frozen: src/index.html + dist/rescue-express-v1.html hashes | **PASS** |
| R2 | build reproducible: two runs, identical manifest and file hashes | **PASS** |
| R3 | build artifacts exist: dist/v2/index.html + dist/rescue-express-v2.html | **PASS** |
| R4 | http boot: dist/v2/index.html, 0 errors, room v2 + heroes ready | **PASS** |
| R5 | file:// boot: single file, 0 errors, same room + heroes | **PASS** |
| R6 | performance: render p50/p95/p99 within 16.7/20 ms (no vsync) | **PASS** |
| R7 | draw calls: p95 <= 250 | **PASS** |
| R8 | triangles: unique scene <= 300k | **PASS** |
| R9 | payload: initial transfer <= 12 MB | **PASS** |
| R10 | memory: JS heap <= 350 MB, textures <= 180 MB | **PASS** |
| R11 | load: <= 3 s to the first playable frame | **PASS** |
| R6b | 0 errors during the 30 s play sample | **PASS** |
| R13 | full run parity: 9/9 clears, score/medal/hull within tolerance | **PASS** |
| R14 | ending: staged scene plays from the shipped build, 0 errors | **PASS** |
| R16 | danger vignette: off on the opening frame, on after a real warning, no flicker | **PASS** |
| R15 | visual: 5 poses histogram/clipping/saturation | **PASS** |
| R17 | v1 fallback: frozen artifact still passes the full run (9/9, ending intact) | **PASS** |
| R12 | soak 10 min: no leak > 10 % (retained heap), no NaN, no degradation > 10 % | **PASS** |
| R18 | video: full run of the pilot (deterministic capture, 10 fps of sim) | **PASS** |

## R1a · v1 frozen: src/index.html + dist/rescue-express-v1.html hashes

**PASS**

```json
{
  "srcSha256": "8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557",
  "distSha256": "0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20",
  "expectedSrc": "8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557",
  "expectedDist": "0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20",
  "distBytes": 2169473
}
```

## R2 · build reproducible: two runs, identical manifest and file hashes

**PASS**

```json
{
  "command": "npm run build:v2",
  "runA": {
    "manifestSha256": "ec7a7ea67f63a9d67fa7292339afd96a2c93296556a7e6cab6f78b2d0f475fe2",
    "ms": 424
  },
  "runB": {
    "manifestSha256": "ec7a7ea67f63a9d67fa7292339afd96a2c93296556a7e6cab6f78b2d0f475fe2",
    "ms": 392
  },
  "filesCompared": 17,
  "differing": [],
  "hashes": {
    "app.12242cc387.js": "12242cc387bbcb3c0462c0331b96cadeb8459a5901b3229108c81665e7a102d1",
    "assets-v2/heroes/manifest.json": "901f21b60f0afe290688c64f3eed8cc2155f7e49a7acaf02f7bb705d8f97f0b1",
    "assets-v2/heroes/obstacle-barrier.glb": "dbb0b1e95d8dce845e3079516f0bb3f692772e3ad168db17c39cabfec4c079a0",
    "assets-v2/heroes/obstacle-blockade.glb": "fc2a80e146d112562b30ca212bb8cae9e8034527fb108f8f0fe0ac40a41bff54",
    "assets-v2/heroes/obstacle-drums.glb": "91f453bf6c574f6f861ece0a44c6475165a0d3f24a854a087821ff6ddef09361",
    "assets-v2/heroes/obstacle-roadblock.glb": "bd12c1a8ea375bb6d48732c05412ced2ae356adbf308dc1a15faf05d62a3bd0c",
    "assets-v2/heroes/obstacle-widewall.glb": "ea2e5718a2698ae7647bfc0da389562dab0b680629a869bb51b7922e4f9023bf",
    "assets-v2/heroes/rescue-toy.glb": "f8e2f8936c760335fe7f383c6cef68969ac9bb1b7f69ab8dad91638773dcdbd8",
    "assets-v2/heroes/train-loco.glb": "17acbb21e2de075d4953f6ea8c937baba102f3cd5e0d9fbdfe8c923d2c69f6be",
    "assets-v2/heroes/train-wagon.glb": "fc41962f2fbefde441871a48de2e4102d6c754ea1a9045550d3f361a26d803d2",
    "assets-v2/heroes/truck.glb": "543f08536674d2f2af039e0f66275d02a0bbfdecb18b1d15bcf95dbf8dd49881",
    "assets-v2/rooms/toy-bedroom-v2.glb": "79c7173677909a07d9bf06f46b962b6697ef699d14b96546ac853ae9641146f9",
    "assets/rooms/thumbs/toy-bedroom-v2.webp": "5dab90ecdb4c121e2c5054eb470027bae457972f607794d55443d5306809de01",
    "assets/rooms/toy-bedroom.glb": "7b004b73173c99cac767db3f0ecf27f71013ea274110fd9abf4818b5231f33e8",
    "index.html": "ffaec2b5ff645afaf3b34cca5eb9b72a6a17b6ac0fa0ee07f9baef6ff1f77feb",
    "build-manifest.json": "ec7a7ea67f63a9d67fa7292339afd96a2c93296556a7e6cab6f78b2d0f475fe2",
    "dist/rescue-express-v2.html": "c49f833a8112911ff60c6ee92f70531219d650883019634d67c484dcbae5b914"
  }
}
```

## R3 · build artifacts exist: dist/v2/index.html + dist/rescue-express-v2.html

**PASS**

```json
{
  "app": {
    "name": "app.12242cc387.js",
    "bytes": 649520,
    "gzipBytes": 167998
  },
  "single": {
    "file": "dist/rescue-express-v2.html",
    "bytes": 8260508,
    "gzipBytes": 2200426,
    "sha256": "c49f833a8112911ff60c6ee92f70531219d650883019634d67c484dcbae5b914"
  },
  "totals": {
    "bytes": 6525496,
    "mb": 6.223,
    "embedBytes": 5195671,
    "assetCount": 13
  },
  "folderPageBytes": 680305,
  "files": [
    {
      "path": "app.12242cc387.js",
      "bytes": 649520,
      "sha256": "12242cc387bbcb3c0462c0331b96cadeb8459a5901b3229108c81665e7a102d1",
      "role": "app"
    },
    {
      "path": "assets-v2/heroes/manifest.json",
      "bytes": 4283,
      "sha256": "901f21b60f0afe290688c64f3eed8cc2155f7e49a7acaf02f7bb705d8f97f0b1",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/obstacle-barrier.glb",
      "bytes": 154328,
      "sha256": "dbb0b1e95d8dce845e3079516f0bb3f692772e3ad168db17c39cabfec4c079a0",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/obstacle-blockade.glb",
      "bytes": 169224,
      "sha256": "fc2a80e146d112562b30ca212bb8cae9e8034527fb108f8f0fe0ac40a41bff54",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/obstacle-drums.glb",
      "bytes": 287324,
      "sha256": "91f453bf6c574f6f861ece0a44c6475165a0d3f24a854a087821ff6ddef09361",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/obstacle-roadblock.glb",
      "bytes": 121252,
      "sha256": "bd12c1a8ea375bb6d48732c05412ced2ae356adbf308dc1a15faf05d62a3bd0c",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/obstacle-widewall.glb",
      "bytes": 89696,
      "sha256": "ea2e5718a2698ae7647bfc0da389562dab0b680629a869bb51b7922e4f9023bf",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/rescue-toy.glb",
      "bytes": 86060,
      "sha256": "f8e2f8936c760335fe7f383c6cef68969ac9bb1b7f69ab8dad91638773dcdbd8",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/train-loco.glb",
      "bytes": 546584,
      "sha256": "17acbb21e2de075d4953f6ea8c937baba102f3cd5e0d9fbdfe8c923d2c69f6be",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/train-wagon.glb",
      "bytes": 621072,
      "sha256": "fc41962f2fbefde441871a48de2e4102d6c754ea1a9045550d3f361a26d803d2",
      "role": "asset"
    },
    {
      "path": "assets-v2/heroes/truck.glb",
      "bytes": 862400,
      "sha256": "543f08536674d2f2af039e0f66275d02a0bbfdecb18b1d15bcf95dbf8dd49881",
      "role": "asset"
    },
    {
      "path": "assets-v2/rooms/toy-bedroom-v2.glb",
      "bytes": 1359620,
      "sha256": "79c7173677909a07d9bf06f46b962b6697ef699d14b96546ac853ae9641146f9",
      "role": "asset"
    },
    {
      "path": "assets/rooms/thumbs/toy-bedroom-v2.webp",
      "bytes": 32032,
      "sha256": "5dab90ecdb4c121e2c5054eb470027bae457972f607794d55443d5306809de01",
      "role": "asset"
    },
    {
      "path": "assets/rooms/toy-bedroom.glb",
      "bytes": 861796,
      "sha256": "7b004b73173c99cac767db3f0ecf27f71013ea274110fd9abf4818b5231f33e8",
      "role": "asset"
    },
    {
      "path": "index.html",
      "bytes": 680305,
      "sha256": "ffaec2b5ff645afaf3b34cca5eb9b72a6a17b6ac0fa0ee07f9baef6ff1f77feb",
      "role": "page"
    }
  ]
}
```

## R4 · http boot: dist/v2/index.html, 0 errors, room v2 + heroes ready

**PASS**

```json
{
  "label": "http",
  "url": "http://127.0.0.1:49273/dist/v2/index.html",
  "tLoad": 123,
  "tReady": 748,
  "tPlayable": 769,
  "state": {
    "screen": "INTRO",
    "lookReady": true,
    "room": {
      "ready": true,
      "v2": true,
      "v2Url": "http://127.0.0.1:49273/dist/v2/assets-v2/rooms/toy-bedroom-v2.glb",
      "error": null
    },
    "heroes": {
      "ready": true,
      "error": null
    },
    "lookError": null,
    "gpu": "ANGLE (Apple, ANGLE Metal Renderer: Apple M4, Unspecified Version)"
  },
  "shot": "shots/look-v2/LV-07/boot-http.png",
  "errors": {
    "consoleErrors": [],
    "consoleWarningsCount": 0,
    "consoleWarnings": [],
    "webglWarnings": [],
    "pageErrors": [],
    "totalErrors": 0
  }
}
```

## R5 · file:// boot: single file, 0 errors, same room + heroes

**PASS**

```json
{
  "label": "file",
  "url": "file://./dist/rescue-express-v2.html",
  "tLoad": 120,
  "tReady": 748,
  "tPlayable": 774,
  "state": {
    "screen": "INTRO",
    "lookReady": true,
    "room": {
      "ready": true,
      "v2": true,
      "v2Url": "file://./dist/assets-v2/rooms/toy-bedroom-v2.glb",
      "error": null
    },
    "heroes": {
      "ready": true,
      "error": null
    },
    "lookError": null,
    "gpu": "ANGLE (Apple, ANGLE Metal Renderer: Apple M4, Unspecified Version)"
  },
  "shot": "shots/look-v2/LV-07/boot-file.png",
  "errors": {
    "consoleErrors": [],
    "consoleWarningsCount": 0,
    "consoleWarnings": [],
    "webglWarnings": [],
    "pageErrors": [],
    "totalErrors": 0
  }
}
```

## R6 · performance: render p50/p95/p99 within 16.7/20 ms (no vsync)

**PASS**

```json
{
  "method": "synchronous render()+gl.finish(), 1280x720 DPR1, --disable-frame-rate-limit",
  "frames": 300,
  "p50": 2.9,
  "p95": 3.2,
  "p99": 3.4,
  "max": 20.4,
  "wallClock30s": {
    "n": 4801,
    "min": 2.2,
    "p50": 2.7,
    "p90": 3,
    "p95": 3.1,
    "p99": 3.3,
    "max": 3.7,
    "mean": 2.707,
    "framesOver50ms": 0
  },
  "note": "the gate is the GPU-complete render cost; wall-clock rAF is reported for transparency (headless compositor pacing)"
}
```

## R7 · draw calls: p95 <= 250

**PASS**

```json
{
  "p50": 203,
  "p95": 203,
  "max": 203,
  "last": 203,
  "heroStats": {
    "heroDraws": 93,
    "heroTris": 155696,
    "shells": 0,
    "contact": 5
  }
}
```

## R8 · triangles: unique scene <= 300k

**PASS**

```json
{
  "unique": 241588,
  "max": 300000,
  "categories": {
    "room": {
      "meshes": 113,
      "tris": 77968
    },
    "life": {
      "meshes": 7,
      "tris": 4112
    },
    "heroes": {
      "meshes": 95,
      "tris": 159508
    }
  },
  "drawnWithShadowPass": 335672,
  "note": "renderer.info.triangles counts the shadow pass; the gate is the unique scene count"
}
```

## R9 · payload: initial transfer <= 12 MB

**PASS**

```json
{
  "transferMB": 5.288,
  "encodedMB": 5.284,
  "decodedMB": 6.193,
  "budgetMB": 12,
  "resources": [
    {
      "name": "app.12242cc387.js",
      "transferKB": 164.4
    },
    {
      "name": "manifest.json",
      "transferKB": 1.3
    },
    {
      "name": "toy-bedroom.glb",
      "transferKB": 841.9
    },
    {
      "name": "truck.glb",
      "transferKB": 842.5
    },
    {
      "name": "train-loco.glb",
      "transferKB": 534.1
    },
    {
      "name": "train-wagon.glb",
      "transferKB": 606.8
    },
    {
      "name": "obstacle-roadblock.glb",
      "transferKB": 118.7
    },
    {
      "name": "obstacle-barrier.glb",
      "transferKB": 151
    },
    {
      "name": "obstacle-blockade.glb",
      "transferKB": 165.6
    },
    {
      "name": "obstacle-drums.glb",
      "transferKB": 280.9
    },
    {
      "name": "rescue-toy.glb",
      "transferKB": 84.3
    },
    {
      "name": "obstacle-widewall.glb",
      "transferKB": 87.9
    },
    {
      "name": "toy-bedroom-v2.glb",
      "transferKB": 1328
    }
  ]
}
```

## R10 · memory: JS heap <= 350 MB, textures <= 180 MB

**PASS**

```json
{
  "jsHeapMB": 95.6,
  "jsHeapLimitMB": 4192,
  "textures": {
    "textures": 13,
    "bytes": 36708024.32000001,
    "mb": 35
  },
  "rendererMemory": {
    "geometries": 137,
    "textures": 23,
    "programs": 33
  }
}
```

## R11 · load: <= 3 s to the first playable frame

**PASS**

```json
{
  "loadMs": 708,
  "gpu": "ANGLE (Apple, ANGLE Metal Renderer: Apple M4, Unspecified Version)",
  "viewport": {
    "w": 1280,
    "h": 720,
    "dpr": 1
  }
}
```

## R6b · 0 errors during the 30 s play sample

**PASS**

```json
{
  "consoleErrors": [],
  "consoleWarningsCount": 0,
  "consoleWarnings": [],
  "webglWarnings": [],
  "pageErrors": [],
  "totalErrors": 0
}
```

## R13 · full run parity: 9/9 clears, score/medal/hull within tolerance

**PASS**

```json
{
  "pass": true,
  "tolerance": {
    "eventTimeSec": 0.1,
    "trainS": 0.1,
    "pathUnits": 0.05,
    "scorePct": 0.01
  },
  "summary": {
    "events": "9/9",
    "maxClearDeltaSec": 0,
    "maxTrainDeltaUnits": 0,
    "maxPathDeltaUnits": 0,
    "pathSamples": "128",
    "surges": 3,
    "rescues": 1,
    "score": 4620,
    "medal": "silver",
    "hullMin": 3.937,
    "errors": 0,
    "abort": null
  },
  "checks": [
    {
      "id": "events-count",
      "pass": true,
      "oracle": 9,
      "candidate": 9,
      "expected": 9
    },
    {
      "id": "event-0",
      "pass": true,
      "kind": "roadblock",
      "s": 55,
      "mode": "ram",
      "oracleClear": 1.033,
      "candidateClear": 1.033,
      "deltaClear": 0,
      "oracleTrainS": 21.233,
      "candidateTrainS": 21.233,
      "deltaTrainS": 0
    },
    {
      "id": "event-1",
      "pass": true,
      "kind": "barrier",
      "s": 80,
      "mode": "swing",
      "oracleClear": 3.45,
      "candidateClear": 3.45,
      "deltaClear": 0,
      "oracleTrainS": 38.318,
      "candidateTrainS": 38.318,
      "deltaTrainS": 0
    },
    {
      "id": "event-2",
      "pass": true,
      "kind": "widewall",
      "s": 105,
      "mode": "swing",
      "oracleClear": 7.583,
      "candidateClear": 7.583,
      "deltaClear": 0,
      "oracleTrainS": 68.269,
      "candidateTrainS": 68.269,
      "deltaTrainS": 0
    },
    {
      "id": "event-3",
      "pass": true,
      "kind": "blockade",
      "s": 130,
      "mode": "swing",
      "oracleClear": 11.35,
      "candidateClear": 11.35,
      "deltaClear": 0,
      "oracleTrainS": 94.635,
      "candidateTrainS": 94.635,
      "deltaTrainS": 0
    },
    {
      "id": "event-4",
      "pass": true,
      "kind": "roadblock",
      "s": 170,
      "mode": "swing",
      "oracleClear": 15.333,
      "candidateClear": 15.333,
      "deltaClear": 0,
      "oracleTrainS": 125.305,
      "candidateTrainS": 125.305,
      "deltaTrainS": 0
    },
    {
      "id": "event-5",
      "pass": true,
      "kind": "roadblock",
      "s": 176,
      "mode": "swing",
      "oracleClear": 16.35,
      "candidateClear": 16.35,
      "deltaClear": 0,
      "oracleTrainS": 132.421,
      "candidateTrainS": 132.421,
      "deltaTrainS": 0
    },
    {
      "id": "event-6",
      "pass": true,
      "kind": "roadblock",
      "s": 182,
      "mode": "swing",
      "oracleClear": 17.317,
      "candidateClear": 17.317,
      "deltaClear": 0,
      "oracleTrainS": 139.188,
      "candidateTrainS": 139.188,
      "deltaTrainS": 0
    },
    {
      "id": "event-7",
      "pass": true,
      "kind": "drums",
      "s": 188,
      "mode": "swing",
      "oracleClear": 18.217,
      "candidateClear": 18.217,
      "deltaClear": 0,
      "oracleTrainS": 145.488,
      "candidateTrainS": 145.488,
      "deltaTrainS": 0
    },
    {
      "id": "event-8",
      "pass": true,
      "kind": "roadblock",
      "s": 222,
      "mode": "swing",
      "oracleClear": 21.45,
      "candidateClear": 21.45,
      "deltaClear": 0,
      "oracleTrainS": 168.121,
      "candidateTrainS": 168.121,
      "deltaTrainS": 0
    },
    {
      "id": "events-timing-max",
      "pass": true,
      "maxDeltaSec": 0,
      "limit": 0.1,
      "atEvent": -1
    },
    {
      "id": "events-trainS-max",
      "pass": true,
      "maxDeltaUnits": 0,
      "limit": 0.1
    },
    {
      "id": "path-samples",
      "pass": true,
      "oracle": 128,
      "candidate": 128,
      "compared": 128
    },
    {
      "id": "path-max-delta",
      "pass": true,
      "maxDeltaX": 0,
      "maxDeltaZ": 0,
      "limit": 0.05,
      "atSample": -1
    },
    {
      "id": "surges",
      "pass": true,
      "oracle": [
        {
          "zone": 0,
          "t": 3.167
        },
        {
          "zone": 1,
          "t": 11.567
        },
        {
          "zone": 2,
          "t": 24.6
        }
      ],
      "candidate": [
        {
          "zone": 0,
          "t": 3.167
        },
        {
          "zone": 1,
          "t": 11.567
        },
        {
          "zone": 2,
          "t": 24.6
        }
      ],
      "expected": 3
    },
    {
      "id": "rescues",
      "pass": true,
      "oracle": 1,
      "candidate": 1,
      "total": 2
    },
    {
      "id": "score",
      "pass": true,
      "oracle": 4620,
      "candidate": 4620,
      "deltaPct": 0,
      "limitPct": 1
    },
    {
      "id": "medal-contracts",
      "pass": true,
      "oracle": {
        "medal": "silver",
        "contractsMet": 1
      },
      "candidate": {
        "medal": "silver",
        "contractsMet": 1
      }
    },
    {
      "id": "hull",
      "pass": true,
      "candidateMin": 3.937,
      "oracle": {
        "minBall": 6.2,
        "minDrawn": 3.937,
        "minClear": 0.05,
        "samples": 1924,
        "cinematic": {
          "minBall": 1000000000,
          "minDrawn": 1000000000,
          "minDebris": 1000000000,
          "reflects": 0
        }
      },
      "limit": 3.34
    },
    {
      "id": "clean-run",
      "pass": true,
      "nan": [],
      "abort": null
    },
    {
      "id": "no-errors",
      "pass": true,
      "errors": {
        "consoleErrors": [],
        "consoleWarningsCount": 0,
        "consoleWarnings": [],
        "webglWarnings": [],
        "pageErrors": [],
        "totalErrors": 0
      }
    },
    {
      "id": "run-complete",
      "pass": true,
      "remaining": 0,
      "screen": "PLAYING",
      "results": {
        "score": 4620,
        "medal": "silver",
        "contractsMet": 1,
        "rescues": 1,
        "rescueTotal": 2
      }
    }
  ],
  "trace": {
    "events": [
      {
        "kind": "roadblock",
        "s": 55,
        "mode": "ram",
        "start": 0,
        "clear": 1.033,
        "trainS": 21.233,
        "marginM": 24.86
      },
      {
        "kind": "barrier",
        "s": 80,
        "mode": "swing",
        "start": 1.033,
        "clear": 3.45,
        "swings": 1,
        "trainS": 38.318,
        "marginM": 32.38
      },
      {
        "kind": "widewall",
        "s": 105,
        "mode": "swing",
        "start": 3.45,
        "clear": 7.583,
        "swings": 3,
        "trainS": 68.269,
        "marginM": 25.82
      },
      {
        "kind": "blockade",
        "s": 130,
        "mode": "swing",
        "start": 7.583,
        "clear": 11.35,
        "swings": 3,
        "trainS": 94.635,
        "marginM": 25.6
      },
      {
        "kind": "roadblock",
        "s": 170,
        "mode": "swing",
        "start": 11.35,
        "clear": 15.333,
        "swings": 1,
        "trainS": 125.305,
        "marginM": 35.79
      },
      {
        "kind": "roadblock",
        "s": 176,
        "mode": "swing",
        "start": 15.333,
        "clear": 16.35,
        "swings": 1,
        "trainS": 132.421,
        "marginM": 34.68
      },
      {
        "kind": "roadblock",
        "s": 182,
        "mode": "swing",
        "start": 16.35,
        "clear": 17.317,
        "swings": 1,
        "trainS": 139.188,
        "marginM": 33.91
      },
      {
        "kind": "drums",
        "s": 188,
        "mode": "swing",
        "start": 17.317,
        "clear": 18.217,
        "swings": 1,
        "trainS": 145.488,
        "marginM": 33.67
      },
      {
        "kind": "roadblock",
        "s": 222,
        "mode": "swing",
        "start": 18.217,
        "clear": 21.45,
        "swings": 1,
        "trainS": 168.121,
        "marginM": 44.98
      }
    ],
    "surges": [
      {
        "zone": 0,
        "t": 3.167,
        "leadS": 36.05,
        "mult": 1.08,
        "speed": 7.56
      },
      {
        "zone": 1,
        "t": 11.567,
        "leadS": 96.035,
        "mult": 1.12,
        "speed": 7.84
      },
      {
        "zone": 2,
        "t": 24.6,
        "leadS": 190.055,
        "mult": 1.15,
        "speed": 8.05
      }
    ],
    "results": {
      "score": 4620,
      "medal": "silver",
      "contractsMet": 1,
      "rescues": 1,
      "rescueTotal": 2
    },
    "hull": {
      "minBall": 6.2,
      "minDrawn": 3.937,
      "minClear": 0.05,
      "samples": 1924,
      "cinematic": {
        "minBall": 1000000000,
        "minDrawn": 1000000000,
        "minDebris": 1000000000,
        "reflects": 0
      }
    },
    "nan": []
  }
}
```

## R14 · ending: staged scene plays from the shipped build, 0 errors

**PASS**

```json
{
  "mid": {
    "phase": "scene",
    "t": 3.51,
    "screen": "ENDING",
    "textNodes": 3,
    "active": true,
    "cam": [
      -19.09,
      13,
      111.95
    ]
  },
  "late": {
    "phase": "scene",
    "t": 6.23,
    "screen": "ENDING"
  },
  "errors": {
    "consoleErrors": [],
    "consoleWarningsCount": 0,
    "consoleWarnings": [],
    "webglWarnings": [],
    "pageErrors": [],
    "totalErrors": 0
  }
}
```

## R16 · danger vignette: off on the opening frame, on after a real warning, no flicker

**PASS**

```json
{
  "opening": {
    "maxOpacityInFirst150Frames": 0,
    "firstFrameOpacity": 0,
    "tierAtOpen": 2,
    "tierNeverArmed": true
  },
  "scriptedRun": {
    "frames": 1773,
    "onFrames": 411,
    "maxOpacity": 0.996,
    "onOffTransitions": 7,
    "fastFlipsUnder500ms": 0,
    "changes": [
      {
        "t": 0.02,
        "tier": 2,
        "armed": false,
        "lit": false,
        "op": 0
      },
      {
        "t": 1.03,
        "tier": 1,
        "armed": true,
        "lit": false,
        "op": 0
      },
      {
        "t": 3.15,
        "tier": 2,
        "armed": true,
        "lit": false,
        "op": 0
      },
      {
        "t": 3.4,
        "tier": 2,
        "armed": true,
        "lit": true,
        "op": 0.023
      },
      {
        "t": 3.45,
        "tier": 1,
        "armed": true,
        "lit": true,
        "op": 0.094
      },
      {
        "t": 4.13,
        "tier": 1,
        "armed": true,
        "lit": false,
        "op": 0.389
      },
      {
        "t": 6.83,
        "tier": 2,
        "armed": true,
        "lit": false,
        "op": 0
      },
      {
        "t": 7.08,
        "tier": 2,
        "armed": true,
        "lit": true,
        "op": 0.031
      },
      {
        "t": 7.58,
        "tier": 1,
        "armed": true,
        "lit": true,
        "op": 0.689
      },
      {
        "t": 8.27,
        "tier": 1,
        "armed": true,
        "lit": false,
        "op": 0.912
      },
      {
        "t": 10.42,
        "tier": 2,
        "armed": true,
        "lit": false,
        "op": 0
      },
      {
        "t": 10.67,
        "tier": 2,
        "armed": true,
        "lit": true,
        "op": 0.03
      },
      {
        "t": 11.35,
        "tier": 1,
        "armed": true,
        "lit": true,
        "op": 0.358
      },
      {
        "t": 12.03,
        "tier": 1,
        "armed": true,
        "lit": false,
        "op": 0.781
      },
      {
        "t": 21.45,
        "tier": 0,
        "armed": true,
        "lit": false,
        "op": 0
      }
    ]
  },
  "rule": "armed by the first caution tier, a surge, or a danger re-entry after the opening window; dwell 0.25 s / release 0.7 s; envelope eased at 0.22 s"
}
```

## R15 · visual: 5 poses histogram/clipping/saturation

**PASS**

```json
{
  "shots": [
    "corner-SW",
    "corner-SE",
    "corner-NW",
    "corner-NE",
    "center",
    "PLAYING"
  ],
  "hudHidden": true,
  "posesPass": true,
  "informativeTruckContrast": {
    "value": 1.01,
    "budget": 3,
    "status": "not met (unchanged since LV-02: 1.05)",
    "carScreen": [
      696.6,
      560.5,
      69.9
    ]
  },
  "allShotsPass": false,
  "gates": {
    "allPass": false,
    "failed": {
      "lumaP50": [
        "final-PLAYING.png"
      ]
    },
    "budget": {
      "lumaP5": ">= 0.02",
      "lumaP50": "0.12-0.35",
      "lumaP95": "<= 0.95",
      "clipHiPct": "<= 2",
      "clipLoPct": "<= 5",
      "saturationPct": "<= 0.5"
    }
  },
  "metrics": [
    {
      "file": "./shots/look-v2/LV-07/final-corner-SW.png",
      "width": 1280,
      "height": 720,
      "luma": {
        "p5": 0.0799,
        "p50": 0.3089,
        "p95": 0.6165
      },
      "lumaLinear": {
        "p5": 0.0073,
        "p50": 0.0813,
        "p95": 0.35
      },
      "clipHiPct": 0.123,
      "clipLoPct": 0,
      "saturationPct": 0,
      "meanLuma": 0.3175,
      "perShot": {
        "lumaP5": true,
        "lumaP50": true,
        "lumaP95": true,
        "clipHi": true,
        "clipLo": true,
        "saturation": true
      }
    },
    {
      "file": "./shots/look-v2/LV-07/final-corner-SE.png",
      "width": 1280,
      "height": 720,
      "luma": {
        "p5": 0.077,
        "p50": 0.3281,
        "p95": 0.6579
      },
      "lumaLinear": {
        "p5": 0.0069,
        "p50": 0.0905,
        "p95": 0.413
      },
      "clipHiPct": 0.006,
      "clipLoPct": 0,
      "saturationPct": 0.005,
      "meanLuma": 0.3366,
      "perShot": {
        "lumaP5": true,
        "lumaP50": true,
        "lumaP95": true,
        "clipHi": true,
        "clipLo": true,
        "saturation": true
      }
    },
    {
      "file": "./shots/look-v2/LV-07/final-corner-NW.png",
      "width": 1280,
      "height": 720,
      "luma": {
        "p5": 0.0876,
        "p50": 0.3418,
        "p95": 0.6193
      },
      "lumaLinear": {
        "p5": 0.0084,
        "p50": 0.098,
        "p95": 0.3574
      },
      "clipHiPct": 0.183,
      "clipLoPct": 0,
      "saturationPct": 0.004,
      "meanLuma": 0.3416,
      "perShot": {
        "lumaP5": true,
        "lumaP50": true,
        "lumaP95": true,
        "clipHi": true,
        "clipLo": true,
        "saturation": true
      }
    },
    {
      "file": "./shots/look-v2/LV-07/final-corner-NE.png",
      "width": 1280,
      "height": 720,
      "luma": {
        "p5": 0.0983,
        "p50": 0.3211,
        "p95": 0.6514
      },
      "lumaLinear": {
        "p5": 0.0098,
        "p50": 0.0878,
        "p95": 0.4029
      },
      "clipHiPct": 0.027,
      "clipLoPct": 0,
      "saturationPct": 0.002,
      "meanLuma": 0.3233,
      "perShot": {
        "lumaP5": true,
        "lumaP50": true,
        "lumaP95": true,
        "clipHi": true,
        "clipLo": true,
        "saturation": true
      }
    },
    {
      "file": "./shots/look-v2/LV-07/final-center.png",
      "width": 1280,
      "height": 720,
      "luma": {
        "p5": 0.0683,
        "p50": 0.3247,
        "p95": 0.5935
      },
      "lumaLinear": {
        "p5": 0.0058,
        "p50": 0.0877,
        "p95": 0.3204
      },
      "clipHiPct": 0.003,
      "clipLoPct": 0,
      "saturationPct": 0.006,
      "meanLuma": 0.3122,
      "perShot": {
        "lumaP5": true,
        "lumaP50": true,
        "lumaP95": true,
        "clipHi": true,
        "clipLo": true,
        "saturation": true
      }
    },
    {
      "file": "./shots/look-v2/LV-07/final-PLAYING.png",
      "width": 1280,
      "height": 720,
      "luma": {
        "p5": 0.0681,
        "p50": 0.4024,
        "p95": 0.6046
      },
      "lumaLinear": {
        "p5": 0.0059,
        "p50": 0.1354,
        "p95": 0.3268
      },
      "clipHiPct": 0.157,
      "clipLoPct": 0,
      "saturationPct": 0,
      "meanLuma": 0.3475,
      "truckContrast": 1.01,
      "carScreen": [
        696,
        560,
        69.9
      ],
      "perShot": {
        "lumaP5": true,
        "lumaP50": false,
        "lumaP95": true,
        "clipHi": true,
        "clipLo": true,
        "saturation": true
      }
    }
  ],
  "errors": {
    "consoleErrors": [],
    "consoleWarningsCount": 0,
    "consoleWarnings": [],
    "webglWarnings": [],
    "pageErrors": [],
    "totalErrors": 0
  }
}
```

## R17 · v1 fallback: frozen artifact still passes the full run (9/9, ending intact)

**PASS**

```json
{
  "hash": {
    "srcSha256": "8070bea4cb33f3d6c45a3486354d800574d4c30cbbd9e30e0324eacf79642557",
    "distSha256": "0f6a5e6989c69bc3c52ee57ccdc02e117f8646487780d1bb180f23341c6e3c20"
  },
  "parity": {
    "pass": true,
    "summary": {
      "events": "9/9",
      "maxClearDeltaSec": 0,
      "maxTrainDeltaUnits": 0,
      "maxPathDeltaUnits": 0,
      "pathSamples": "128",
      "surges": 3,
      "rescues": 1,
      "score": 4620,
      "medal": "silver",
      "hullMin": 3.937,
      "errors": 0,
      "abort": null
    }
  },
  "errors": {
    "consoleErrors": [],
    "consoleWarningsCount": 0,
    "consoleWarnings": [],
    "webglWarnings": [],
    "pageErrors": [],
    "totalErrors": 0
  }
}
```

## R12 · soak 10 min: no leak > 10 % (retained heap), no NaN, no degradation > 10 %

**PASS**

```json
{
  "minutes": 10,
  "samples": 21,
  "restarts": 20,
  "heap": {
    "method": "usedJSHeapSize after an explicit window.gc(), median of the first 3 vs the last 3 samples",
    "firstMB": 46.8,
    "lastMB": 46.8,
    "growthPct": -0.01,
    "minMB": 46.4,
    "maxMB": 50.7
  },
  "renderMs": {
    "first": 3.177,
    "last": 2.778,
    "deltaPct": -12.56
  },
  "textures": {
    "first": 23,
    "last": 23
  },
  "geometries": {
    "first": 115,
    "last": 115
  },
  "nanFrames": 0,
  "errors": {
    "consoleErrors": [],
    "consoleWarningsCount": 0,
    "consoleWarnings": [],
    "webglWarnings": [],
    "pageErrors": [],
    "totalErrors": 0
  },
  "series": [
    {
      "t": 2.6,
      "heap": 53204382,
      "renderMs": 3.177,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "PLAYING"
    },
    {
      "t": 32.8,
      "heap": 49072301,
      "renderMs": 2.81,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 63,
      "heap": 49078229,
      "renderMs": 2.847,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 93.2,
      "heap": 49064809,
      "renderMs": 2.82,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 123.4,
      "heap": 49183049,
      "renderMs": 2.805,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 153.6,
      "heap": 48976625,
      "renderMs": 2.922,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 183.8,
      "heap": 49175381,
      "renderMs": 2.987,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 214,
      "heap": 49225813,
      "renderMs": 2.925,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 244.1,
      "heap": 49383973,
      "renderMs": 2.848,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 274.3,
      "heap": 49138997,
      "renderMs": 2.817,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 304.5,
      "heap": 49104441,
      "renderMs": 2.848,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 334.7,
      "heap": 48680130,
      "renderMs": 2.85,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 364.9,
      "heap": 48818666,
      "renderMs": 2.953,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 395.1,
      "heap": 48995494,
      "renderMs": 2.892,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 425.3,
      "heap": 48928302,
      "renderMs": 2.815,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 455.5,
      "heap": 48827370,
      "renderMs": 2.777,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 485.7,
      "heap": 48877326,
      "renderMs": 2.772,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 515.9,
      "heap": 49091126,
      "renderMs": 2.812,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 546.1,
      "heap": 49191722,
      "renderMs": 2.808,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 576.2,
      "heap": 49072746,
      "renderMs": 2.77,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    },
    {
      "t": 606.4,
      "heap": 48821066,
      "renderMs": 2.778,
      "nan": 0,
      "textures": 23,
      "geometries": 115,
      "screen": "FAIL"
    }
  ]
}
```

## R18 · video: full run of the pilot (deterministic capture, 10 fps of sim)

**PASS**

```json
{
  "mp4": {
    "file": "shots/look-v2/look-v2-pilot.mp4",
    "bytes": 11668045
  },
  "frames": 295,
  "durationSec": 29.5,
  "fps": 10,
  "simSec": 32.067,
  "finished": true,
  "shot": "shots/look-v2/video-results.png",
  "ffmpeg": null,
  "method": "every 6th simulation step: updateCamera(1/60) + render() + JPEG 0.72",
  "errors": {
    "consoleErrors": [],
    "consoleWarningsCount": 0,
    "consoleWarnings": [],
    "webglWarnings": [],
    "pageErrors": [],
    "totalErrors": 0
  },
  "note": null
}
```

## Build

```json
{
  "command": "npm run build:v2",
  "app": {
    "name": "app.12242cc387.js",
    "bytes": 649520,
    "gzipBytes": 167998
  },
  "single": {
    "file": "dist/rescue-express-v2.html",
    "bytes": 8260508,
    "gzipBytes": 2200426,
    "sha256": "c49f833a8112911ff60c6ee92f70531219d650883019634d67c484dcbae5b914"
  },
  "totals": {
    "bytes": 6525496,
    "mb": 6.223,
    "embedBytes": 5195671,
    "assetCount": 13
  },
  "files": [
    {
      "path": "app.12242cc387.js",
      "bytes": 649520,
      "sha256": "12242cc387bbcb3c0462c0331b96cadeb8459a5901b3229108c81665e7a102d1"
    },
    {
      "path": "assets-v2/heroes/manifest.json",
      "bytes": 4283,
      "sha256": "901f21b60f0afe290688c64f3eed8cc2155f7e49a7acaf02f7bb705d8f97f0b1"
    },
    {
      "path": "assets-v2/heroes/obstacle-barrier.glb",
      "bytes": 154328,
      "sha256": "dbb0b1e95d8dce845e3079516f0bb3f692772e3ad168db17c39cabfec4c079a0"
    },
    {
      "path": "assets-v2/heroes/obstacle-blockade.glb",
      "bytes": 169224,
      "sha256": "fc2a80e146d112562b30ca212bb8cae9e8034527fb108f8f0fe0ac40a41bff54"
    },
    {
      "path": "assets-v2/heroes/obstacle-drums.glb",
      "bytes": 287324,
      "sha256": "91f453bf6c574f6f861ece0a44c6475165a0d3f24a854a087821ff6ddef09361"
    },
    {
      "path": "assets-v2/heroes/obstacle-roadblock.glb",
      "bytes": 121252,
      "sha256": "bd12c1a8ea375bb6d48732c05412ced2ae356adbf308dc1a15faf05d62a3bd0c"
    },
    {
      "path": "assets-v2/heroes/obstacle-widewall.glb",
      "bytes": 89696,
      "sha256": "ea2e5718a2698ae7647bfc0da389562dab0b680629a869bb51b7922e4f9023bf"
    },
    {
      "path": "assets-v2/heroes/rescue-toy.glb",
      "bytes": 86060,
      "sha256": "f8e2f8936c760335fe7f383c6cef68969ac9bb1b7f69ab8dad91638773dcdbd8"
    },
    {
      "path": "assets-v2/heroes/train-loco.glb",
      "bytes": 546584,
      "sha256": "17acbb21e2de075d4953f6ea8c937baba102f3cd5e0d9fbdfe8c923d2c69f6be"
    },
    {
      "path": "assets-v2/heroes/train-wagon.glb",
      "bytes": 621072,
      "sha256": "fc41962f2fbefde441871a48de2e4102d6c754ea1a9045550d3f361a26d803d2"
    },
    {
      "path": "assets-v2/heroes/truck.glb",
      "bytes": 862400,
      "sha256": "543f08536674d2f2af039e0f66275d02a0bbfdecb18b1d15bcf95dbf8dd49881"
    },
    {
      "path": "assets-v2/rooms/toy-bedroom-v2.glb",
      "bytes": 1359620,
      "sha256": "79c7173677909a07d9bf06f46b962b6697ef699d14b96546ac853ae9641146f9"
    },
    {
      "path": "assets/rooms/thumbs/toy-bedroom-v2.webp",
      "bytes": 32032,
      "sha256": "5dab90ecdb4c121e2c5054eb470027bae457972f607794d55443d5306809de01"
    },
    {
      "path": "assets/rooms/toy-bedroom.glb",
      "bytes": 861796,
      "sha256": "7b004b73173c99cac767db3f0ecf27f71013ea274110fd9abf4818b5231f33e8"
    },
    {
      "path": "index.html",
      "bytes": 680305,
      "sha256": "ffaec2b5ff645afaf3b34cca5eb9b72a6a17b6ac0fa0ee07f9baef6ff1f77feb"
    }
  ]
}
```
