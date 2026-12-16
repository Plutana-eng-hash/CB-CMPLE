from pathlib import Path

path = Path("upstream/frontend/src/main.tsx")
source = path.read_text()

replacements = [
    (
        'let readyToPlay = use(this.authState).map(\n\t\t(x) => import.meta.env.DEV || x.type === "done"\n\t);',
        'let readyToPlay = use(this.authState).map(() => true);'
    ),
    (
        '\tthis.cx.mount = async () => {\n\t\tlet token: Token | undefined;',
        '\tlet offlinePlayerName = "";\n\tthis.cx.mount = async () => {\n\t\twhile (!offlinePlayerName.trim()) {\n\t\t\tofflinePlayerName = window.prompt("Enter your Minecraft username to continue:")?.trim() ?? "";\n\t\t}\n\t\tthis.authState = { type: "ready" };\n\t};\n\n\t/* Microsoft sign-in is intentionally bypassed for this offline-profile build.\n\tthis.cx.mount = async () => {\n\t\tlet token: Token | undefined;'
    ),
    (
        '\t\tthrow new Error("no auth");',
        '\t\treturn {\n\t\t\tplayerName: offlinePlayerName,\n\t\t\tuuid: "",\n\t\t\taccessToken: "0",\n\t\t\tuserType: "legacy",\n\t\t};'
    ),
    (
        '\t\t}\n\t};\n\tlet auth = async () => {',
        '\t\t}\n\t};\n\t*/\n\tlet auth = async () => {'
    ),
    (
        'You will need to own Minecraft on a Microsoft account and sign in to use\n\t\t\t\tthis port. It will download Minecraft automatically into the browser',
        'This build uses an offline player profile. Enter a username in the browser\n\t\t\t\tpopup to continue. It will download Minecraft automatically into the browser'
    ),
]
for old, new in replacements:
    if old not in source:
        raise SystemExit("Expected upstream source fragment not found; refusing partial patch: " + old[:100])
    source = source.replace(old, new, 1)

path.write_text(source)
print("Patched offline username prompt and bypassed Microsoft authentication.")
