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
		const customJarUrl = new URL("plt-custom-Plutana-1.16.5.jar", import.meta.env.BASE_URL).toString();
		const customJarResponse = await fetch(customJarUrl, { cache: "no-cache" });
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
source = source.replace("Runner.style = css`\\n\\t:scope {", "Runner.style = css`\\n\\t.header { display: none; }\\n\\t:scope {", 1)

path.write_text(source)
print("Patched auto-start offline launcher, persistent username, minimal runtime screen, and custom client JAR.")
