from pathlib import Path

path = Path("upstream/frontend/src/main.tsx")
source = path.read_text()

old_ready = '''let readyToPlay = use(this.authState).map(
		(x) => import.meta.env.DEV || x.type === "done"
	);'''
if old_ready not in source:
    raise SystemExit("Launcher play-state code was not found")
source = source.replace(old_ready, 'let readyToPlay = use(this.authState).map(() => true);', 1)

launcher = source.index("function Launcher(")
mount_start = source.index("\tthis.cx.mount = async () => {", launcher)
auth_start = source.index("\n\tlet auth = async () => {", mount_start)
source = source[:mount_start] + '''\tlet offlinePlayerName = "";
\tthis.cx.mount = async () => {
\t\twhile (!offlinePlayerName.trim()) {
\t\t\tofflinePlayerName = window.prompt("Enter your Minecraft username to continue:")?.trim() ?? "";
\t\t}
\t\tthis.authState = { type: "ready" };
\t};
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

path.write_text(source)
print("Patched launcher: mandatory browser username prompt, offline profile, and Minecraft 1.16.5 defaults.")
