from pathlib import Path

path = Path("upstream/frontend/src/main.tsx")
source = path.read_text()

# The offline launcher no longer uses the upstream refresh-token flow.
# Remove its now-unused import because the upstream frontend runs tsc with noUnusedLocals.
source = source.replace("\trefreshToken,\n", "", 1)

old_ready = '''let readyToPlay = use(this.authState).map(
		(x) => import.meta.env.DEV || x.type === "done"
	);'''
if old_ready not in source:
    raise SystemExit("Launcher play-state code was not found")
source = source.replace(old_ready, 'let readyToPlay = use(this.authState).map(() => true);', 1)

launcher = source.index("function Launcher(")
mount_start = source.index("\tthis.cx.mount = async () => {", launcher)
auth_start = source.index("\n\tlet auth = async () => {", mount_start)
source = source[:mount_start] + '''	let offlinePlayerName = "";
	this.cx.mount = async () => {
		let savedName = "";
		try { savedName = window.localStorage.getItem("cb-cmple-username") ?? ""; } catch {}
		offlinePlayerName = (savedName || window.prompt("Enter your Minecraft username:") || "").trim();
		if (!offlinePlayerName) return;
		try { window.localStorage.setItem("cb-cmple-username", offlinePlayerName); } catch {}
		this.play({
			playerName: offlinePlayerName,
			uuid: "",
			accessToken: "0",
			userType: "legacy",
		});
	};
''' + source[auth_start:]

old_auth_error = '\t\tthrow new Error("no auth");'
new_offline_profile = '''\t\treturn {
\t\t\tplayerName: offlinePlayerName,
\t\t\tuuid: "",
\t\t\taccessToken: "0",
\t\t\tuserType: "legacy",
\t\t};'''
if old_auth_error not in source:
    raise SystemExit("Offline auth fallback insertion point was not found")
source = source.replace(old_auth_error, new_offline_profile, 1)

old_copy = 'You will need to own Minecraft on a Microsoft account and sign in to use\n\t\t\t\tthis port. It will download Minecraft automatically into the browser'
new_copy = 'This build uses an offline player profile. Enter a username in the browser\n\t\t\t\tpopup to continue. It will download Minecraft automatically into the browser'
if old_copy not in source:
    raise SystemExit("Launcher authentication description was not found")
source = source.replace(old_copy, new_copy, 1)

old_defaults = """this.version = "26.2";
	this.fabric = "0.19.5";"""
new_defaults = """this.version = "1.16.5";
	this.fabric = "0.16.10";"""
if old_defaults not in source:
    raise SystemExit("Default Minecraft/Fabric version settings were not found")
source = source.replace(old_defaults, new_defaults, 1)

minecraft_path = Path("upstream/frontend/src/minecraft.ts")
minecraft_source = minecraft_path.read_text()
client_download_marker = """	clientProgress.complete(0, clientSize);

	const clientMappingsDownload = await resolveMojangClientMappingsDownload(resolvedVersion, mojangVersionManifestUrl);"""
client_download_patch = """	clientProgress.complete(0, clientSize);

	// Install the repository custom 1.16.5 client JAR in browser storage.
	if (resolvedVersion === "1.16.5") {
		const customJarUrl = new URL("/plt-custom-Plutana-1.16.5.jar", window.location.origin).toString();
		const customJarResponse = await fetch(customJarUrl, { cache: "force-cache" });
		if (!customJarResponse.ok) {
			throw new Error("Custom Minecraft 1.16.5 client JAR download failed: HTTP " + customJarResponse.status);
		}
		const customJar = await customJarResponse.arrayBuffer();
		const digest = await crypto.subtle.digest("SHA-1", customJar);
		const customSha1 = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
		await writeFileToOpfs(root, clientJarPath, customJar);
		const mutableManifest = versionManifest as PrismMinecraftVersion & { downloads?: { client?: DownloadInfo } };
		mutableManifest.downloads ??= {};
		mutableManifest.downloads.client = { url: customJarUrl, sha1: customSha1, size: customJar.byteLength };
		await writeFileToOpfs(root, versionJsonPath, JSON.stringify(mutableManifest));
		clientProgress.complete(0, customJar.byteLength);
	}

	const clientMappingsDownload = await resolveMojangClientMappingsDownload(resolvedVersion, mojangVersionManifestUrl);"""
if client_download_marker not in minecraft_source:
    raise SystemExit("Could not find Minecraft client download insertion point")
minecraft_source = minecraft_source.replace(client_download_marker, client_download_patch, 1)
minecraft_path.write_text(minecraft_source)

# Replace the informational launcher page with a blank auto-start surface.
launcher_return = source.index("\treturn (", launcher)
launcher_logo = source.index("\t\t\t<Logo />", launcher_return)
launcher_end = source.index("\n\t);", launcher_logo) + len("\n\t);")
source = source[:launcher_return] + "\treturn <div />;" + source[launcher_end:]

# Keep the game canvas and debug log, but hide the upstream toolbar.
source = source.replace("Runner.style = css`\n\t:scope {", "Runner.style = css`\n\t.header { display: none; }\n\t:scope { position: relative; width: 100%; height: 100dvh; min-height: 0; overflow: hidden; display: grid !important; grid-template-rows: minmax(0, 1fr) minmax(9rem, 30dvh) !important; grid-template-columns: minmax(0, 1fr); gap: 0; }\n\t.canvas { grid-row: 1; grid-column: 1; align-self: stretch; width: 100%; max-width: 100%; height: 100%; min-width: 0; min-height: 0; flex: none; aspect-ratio: auto; contain: size; }\n\t.canvas .waiting { font-size: clamp(1rem, 2vw, 1.5rem); line-height: 1.2; padding: 1rem; text-align: center; background: transparent; }\n\t.debug-panel { grid-row: 2; grid-column: 1; align-self: stretch; }\n\t@media (max-height: 500px) { :scope { grid-template-rows: minmax(0, 1fr) minmax(6rem, 30dvh); } }", 1)

# Preserve every console line and capture browser/runtime exceptions for copyable diagnostics.
log_path = Path("upstream/frontend/src/dotnet/log.ts")
log_source = log_path.read_text()
log_source = log_source.replace("//logs.push(str);", "logs.push(`[${new Date().toISOString()}] [${color}] ${str}`);")
log_source = log_source.replace('''export const console_debug = proxyConsole("debug", "debug");''', '''export const console_debug = proxyConsole("debug", "debug");

function captureBrowserError(color: Log["color"], message: string) {
	const entry = `[${new Date().toISOString()}] [${color}] ${message}`;
	logs.push(entry);
	for (const logger of loglisteners) logger({ color, log: entry });
}
if (typeof window !== "undefined") {
	window.addEventListener("error", (event) => {
		const detail = event.error?.stack || event.message || "Unknown window error";
		captureBrowserError("error", `Uncaught browser error: ${detail} (${event.filename || "unknown"}:${event.lineno || 0}:${event.colno || 0})`);
	});
	window.addEventListener("unhandledrejection", (event) => {
		const reason = event.reason;
		captureBrowserError("error", `Unhandled promise rejection: ${reason?.stack || reason?.message || String(reason)}`);
	});
	window.addEventListener("securitypolicyviolation", (event) => {
		captureBrowserError("warning", `CSP violation: ${event.violatedDirective} blocked ${event.blockedURI}`);
	});
	captureBrowserError("info", `Browser diagnostics: ${navigator.userAgent}; secureContext=${window.isSecureContext}; crossOriginIsolated=${window.crossOriginIsolated}; SharedArrayBuffer=${typeof SharedArrayBuffer !== "undefined"}; OPFS=${typeof navigator.storage?.getDirectory === "function"}`);
}''')
log_path.write_text(log_source)

# Add a one-tap copy-all control above the complete, scrollable runtime log.
log_view_path = Path("upstream/frontend/src/ui/LogView.tsx")
log_view = log_view_path.read_text()
log_view = log_view.replace('import { loglisteners, type Log } from "../dotnet/log";', 'import { loglisteners, type Log } from "../dotnet/log";\nimport { Button } from "./Button";')
log_view = log_view.replace('''	return (
		<div
			class="component-log"''', '''	const copyAll = async () => {
		const allLogs = ((globalThis as any).logs as string[] | undefined) || [];
		const text = allLogs.length ? allLogs.join("\\n") : contentText();
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			const area = document.createElement("textarea");
			area.value = text;
			area.style.position = "fixed";
			area.style.opacity = "0";
			document.body.append(area);
			area.select();
			document.execCommand("copy");
			area.remove();
		}
	};
	const contentText = () => this.root.querySelector(".log-content")?.textContent || "";
	return (
		<div class="debug-panel">
			<div class="debug-toolbar">
				<strong>Debug output</strong>
				<span class="debug-spacer" />
				<Button type="normal" on:click={copyAll}>Copy</Button>
			</div>
			<div
			class="component-log"''')
log_view = log_view.replace('''		</div>
	);
}
LogView.style''', '''			</div>
		</div>
	);
}
LogView.style''', 1)
log_view = log_view.replace('''	:scope {
		min-height: 0;''', '''	:scope {
		min-height: 0;''', 1)
log_view = log_view.replace('''	:scope {
		min-height: 0;
		flex: 1;''', '''	:scope {
		min-height: 0;
		flex: 1;''', 1)
log_view = log_view.replace('''	.log-content {
''', '''	:scope { display: grid !important; grid-template-rows: 2.8rem minmax(0, 1fr) !important; grid-template-columns: minmax(0, 1fr) !important; width: 100% !important; height: 100% !important; min-height: 0 !important; max-height: none !important; flex: none !important; flex-direction: initial !important; gap: 0 !important; padding: 0 !important; contain: none !important; overflow: hidden !important; box-sizing: border-box !important; background: var(--bg-sub); }
	.debug-panel { position: relative !important; inset: auto !important; z-index: 20 !important; width: 100% !important; grid-row: 2 !important; grid-column: 1 !important; height: 100% !important; max-height: none !important; min-height: 0 !important; flex: none !important; margin: 0 !important; display: grid !important; grid-template-rows: 2.8rem minmax(0, 1fr) !important; grid-template-columns: minmax(0, 1fr) !important; overflow: hidden !important; background: var(--bg-sub); border-top: 0.1rem solid var(--surface4); box-sizing: border-box !important; }
	.debug-toolbar { position: relative !important; grid-row: 1 !important; grid-column: 1 !important; top: auto !important; z-index: 21 !important; flex: none !important; width: 100%; height: 3.1rem; min-height: 3.1rem; box-sizing: border-box; display: flex !important; align-items: center; gap: 0.5rem; padding: 0.4rem 0.65rem; background: #17191d !important; border: 2px solid var(--surface4); border-bottom: 2px solid var(--surface6); font-family: var(--font-mono); font-size: 0.85rem; }
	.debug-toolbar button { margin-inline-start: auto !important; flex: 0 0 auto !important; }
	.debug-spacer { flex: 1 1 auto; }
	.component-log { position: relative !important; grid-row: 2 !important; grid-column: 1 !important; flex: none !important; min-height: 0 !important; max-height: none !important; height: auto !important; min-width: 0 !important; width: 100% !important; overflow-x: auto !important; overflow-y: scroll !important; overscroll-behavior: contain; touch-action: pan-y pan-x; scrollbar-gutter: stable; contain: none !important; display: block !important; padding: 0.5rem; -webkit-overflow-scrolling: touch; }
	.component-log .log-content {
		margin: 0 !important;
		flex: none !important;
		min-width: 0;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
		word-break: break-word;
	}
	@media (max-width: 600px) {
		.debug-toolbar { gap: 0.25rem; padding: 0.35rem 0.5rem; font-size: 0.7rem; }
		.debug-toolbar { gap: 0.25rem; padding: 0.4rem; font-size: 0.7rem; }
		.debug-toolbar button { min-width: 0; padding: 0.35rem 0.45rem; font-size: 0.7rem; }
		.component-log { padding: 0.35rem; font-size: clamp(0.58rem, 1.8vw, 0.72rem); line-height: 1.3; }
	}
	@media (max-height: 420px) {
		.debug-toolbar { padding-block: 0.25rem; }
		.component-log { font-size: 0.65rem; }
	}
	.log-content {
''')
log_view_path.write_text(log_view)

path.write_text(source)

# The minimal auto-start page intentionally removes the upstream sign-in UI,
# leaving its imports and auth-only helpers unused. Upstream enables
# noUnusedLocals, so disable that check for this generated, pared-down frontend.
tsconfig_path = Path("upstream/frontend/tsconfig.json")
tsconfig = tsconfig_path.read_text()
if '"noUnusedLocals": true' not in tsconfig:
    raise SystemExit("Expected noUnusedLocals compiler setting was not found")
tsconfig_path.write_text(tsconfig.replace('"noUnusedLocals": true', '"noUnusedLocals": false', 1))


# Tune startup overhead for both low-end phones and desktop browsers without
# changing the game version or its saved OPFS files.
dotnet_path = Path("upstream/frontend/src/dotnet/index.ts")
dotnet_source = dotnet_path.read_text()
replacements = [
    ("withConfig({ pthreadPoolInitialSize: 16 })",
     "withConfig({ pthreadPoolInitialSize: Math.max(2, Math.min(navigator.hardwareConcurrency || 4, 4)) })"),
    ('["org.lwjgl.util.Debug", "true"]', '["org.lwjgl.util.Debug", "false"]'),
    ('["org.lwjgl.util.DebugLoader", "true"]', '["org.lwjgl.util.DebugLoader", "false"]'),
    ('withEnvironmentVariable("MONO_LOG_LEVEL", "debug")', 'withEnvironmentVariable("MONO_LOG_LEVEL", "warning")'),
    # The in-place relink drain escapes DynamicClassLoaderFactory.Resolve as a
    # fatal TypeResolve exception during Fabric/Mixin startup. Use the safer
    # delegate-based lazy-body path and avoid signature-triggered relinking.
    ('withEnvironmentVariable("IKVM_LAZY_INPLACE", "1")', 'withEnvironmentVariable("IKVM_LAZY_INPLACE", "0")'),
    ('withEnvironmentVariable("IKVM_LAZY_SIG", "1")', 'withEnvironmentVariable("IKVM_LAZY_SIG", "0")'),
]
for old, new in replacements:
    if old not in dotnet_source:
        raise SystemExit(f"Runtime optimization insertion point was not found: {old}")
    dotnet_source = dotnet_source.replace(old, new, 1)
dotnet_path.write_text(dotnet_source)

minecraft_path = Path("upstream/frontend/src/minecraft.ts")
minecraft_source = minecraft_path.read_text()
old_workers = "const DEFAULT_SHA1_WORKER_COUNT = 8;"
if old_workers not in minecraft_source:
    raise SystemExit("SHA-1 worker setting was not found")
minecraft_source = minecraft_source.replace(old_workers, "const DEFAULT_SHA1_WORKER_COUNT = 4;", 1)
minecraft_path.write_text(minecraft_source)

print("Patched auto-start launcher, persistent username, and full copyable browser/runtime diagnostics.")
