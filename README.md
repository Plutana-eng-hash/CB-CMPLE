# CB-CMPLE — Minecraft in Chrome

CB-CMPLE packages the upstream [r58Playz/ikvmcraft](https://github.com/r58Playz/ikvmcraft) browser runtime and provides GitHub Actions builds plus an experimental JAR-to-IKVM-assembly conversion pipeline.

## What it does

- Builds the upstream Minecraft browser runtime for Chrome using Mono WebAssembly + IKVM.
- Publishes the built site as a GitHub Actions artifact named `cb-cmple-web`.
- Converts Java JAR inputs in `input-jars/` into IKVM managed assemblies (`.dll`) using the same IKVM compiler toolchain. Converted assemblies are uploaded as `cb-cmple-converted-jars`.
- Keeps the upstream runtime source checked out at build time, pinned to its `master` branch. The upstream project is not rewritten or silently patched.

## Build the browser runtime

1. Open **Actions → CB-CMPLE Build**.
2. Select **Run workflow** (or push a commit).
3. Download the `cb-cmple-web` artifact from the successful run.
4. Host the contents of that artifact on a static HTTPS host. Use HTTPS because browser storage, WebAssembly and WebGPU require secure-context support in modern browsers.

The runtime build follows the upstream project's documented Linux build: pnpm, Node 24, .NET 11, Mono, and its required WebAssembly/IKVM bundles.

## Convert a JAR

1. Add one or more `.jar` files to `input-jars/` and commit them, or run **Actions → Convert JARs for IKVM WASM** after adding them.
2. Download the `cb-cmple-converted-jars` artifact.
3. Each input JAR produces a corresponding `.dll` assembly when IKVM can compile it.

**Compatibility limitation:** this produces an IKVM managed assembly intended to be loaded by the IKVM WebAssembly runtime; it does not translate arbitrary Java bytecode into standalone browser-native WebAssembly. Java APIs, native libraries, reflection patterns, dependencies and game/mod integration can still require compatibility work. A converted DLL alone is not a complete Minecraft mod or a complete runnable browser game. The upstream Minecraft runtime currently targets Fabric and documents support for Minecraft 1.13–26.2; individual mods and JARs are not guaranteed to work.

For best results, include a JAR's required dependencies and test it against the target Minecraft/Fabric version. Never upload copyrighted game JARs unless you have the right to distribute them.

## Chrome deployment requirements (important)

The generated `cb-cmple-web` artifact contains a root `_headers` file. Deploy the **contents** of the artifact (the files inside the ZIP, not the ZIP itself) to a static host that applies Netlify/Cloudflare Pages-style `_headers` rules. The responses for the site must include:

- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`

Serve the site over HTTPS. These headers make `crossOriginIsolated` true, which is required for `SharedArrayBuffer`; HTTPS is required for OPFS outside localhost. GitHub's repository file viewer and ordinary GitHub Pages hosting do not apply a `_headers` file, so they are not a valid deployment target for this threaded runtime unless equivalent response headers are configured at the hosting layer. If the browser still shows the initial unsupported-browser message, inspect the deployed page's response headers and confirm `window.crossOriginIsolated === true`, `typeof SharedArrayBuffer !== "undefined"`, and `!!navigator.storage?.getDirectory` in Chrome DevTools.

## Upstream and license

The runtime is based on [r58Playz/ikvmcraft](https://github.com/r58Playz/ikvmcraft), licensed under **GNU Affero General Public License v3.0 (AGPL-3.0)**. See [LICENSE](https://github.com/r58Playz/ikvmcraft/blob/master/LICENSE) in the upstream project. This repository's workflows fetch the upstream source during CI; they do not remove its license or attribution.

Minecraft is not an official product of or associated with Mojang or Microsoft.
