from pathlib import Path

def patch(path, old, new, label):
    p = Path(path)
    s = p.read_text()
    if old not in s:
        raise SystemExit("Missing target: " + label)
    p.write_text(s.replace(old, new, 1))

patch("upstream/frontend/src/main.tsx",
"let runtimeReady = false;\n\tlet starting = false;",
"let runtimeReady = false;\n\tlet starting = false;\n\tlet initStage = \"Initializing runtime\";\n\tlet initStageStarted = performance.now();", "runtime state")
patch("upstream/frontend/src/main.tsx",
"\t\t\t\tthis.loadState = \"Initializing runtime\";\n\t\t\t\tawait initDotnet(this.canvas);\n\t\t\t\truntimeReady = true;",
"\t\t\t\tinitStage = \"Initializing runtime\";\n\t\t\t\tinitStageStarted = performance.now();\n\t\t\t\tthis.loadState = initStage;\n\t\t\t\tconst statusTimer = window.setInterval(() => {\n\t\t\t\t\tconst elapsed = Math.floor((performance.now() - initStageStarted) / 1000);\n\t\t\t\t\tthis.loadState = initStage + \" · \" + elapsed + \"s\";\n\t\t\t\t}, 1000);\n\t\t\t\ttry {\n\t\t\t\t\tawait initDotnet(this.canvas, (stage) => {\n\t\t\t\t\t\tinitStage = stage;\n\t\t\t\t\t\tinitStageStarted = performance.now();\n\t\t\t\t\t\tthis.loadState = stage;\n\t\t\t\t\t});\n\t\t\t\t} finally { window.clearInterval(statusTimer); }\n\t\t\t\truntimeReady = true;", "live startup status")
patch("upstream/frontend/src/dotnet/index.ts",
"export async function initDotnet(canvas: HTMLCanvasElement) {",
"export async function initDotnet(canvas: HTMLCanvasElement, onStage?: (stage: string) => void) {", "init callback")
tick = chr(96)
opfs = "\tawait provisionOpfsFile(benchJar, " + tick + "/" + chr(36) + "{benchJar}" + tick + ");"
patch("upstream/frontend/src/dotnet/index.ts", opfs,
"\tonStage?.(\"Preparing browser storage\");\n" + opfs, "OPFS milestone")
patch("upstream/frontend/src/dotnet/index.ts",
"\truntime = await builder.create();",
"\tonStage?.(\"Loading .NET WebAssembly runtime\");\n\truntime = await builder.create();", ".NET milestone")
patch("upstream/frontend/src/dotnet/index.ts",
"\tconsole.debug(\"PreInit...\");\n\tawait runtime.runMain();",
"\tonStage?.(\"Starting the Java runtime — first startup can take a while\");\n\tconsole.debug(\"PreInit...\");\n\tawait runtime.runMain();\n\tonStage?.(\"Preparing Minecraft and Fabric classes\");", "Java milestone")

log = r'''import { css, type FC } from "dreamland/core";
import { loglisteners, type Log } from "../dotnet/log";

const MAX_LINES = 10000;

export function LogView(this: FC<{ scrolling: boolean }>) {
    this.cx.mount = () => {
        const content = this.root.querySelector(".log-content") as HTMLDivElement;
        const pending: Log[] = [];
        let frame = 0;
        const append = (color: Log["color"], value: string, target: DocumentFragment | HTMLDivElement) => {
            for (const text of value.split(/\r\n?|\n/)) {
                const line = document.createElement("div");
                line.className = "log log-" + color;
                line.textContent = text;
                target.append(line);
            }
        };
        const flush = () => {
            frame = 0;
            const fragment = document.createDocumentFragment();
            for (const entry of pending) append(entry.color, entry.log, fragment);
            content.append(fragment);
            pending.length = 0;
            while (content.childElementCount > MAX_LINES) {
                const n = Math.min(1000, content.childElementCount - MAX_LINES);
                for (let i = 0; i < n; i++) content.firstElementChild?.remove();
            }
        };
        const history = ((globalThis as any).logs as string[] | undefined) || [];
        for (const line of history.slice(-MAX_LINES)) append("default", line, content);
        loglisteners.push((entry) => {
            pending.push(entry);
            if (!frame) frame = requestAnimationFrame(flush);
        });
    };

    const copyAll = async () => {
        const history = ((globalThis as any).logs as string[] | undefined) || [];
        const content = this.root.querySelector(".log-content");
        const value = history.length ? history.join("\n") : (content?.textContent || "");
        const button = this.root.querySelector(".copy-button") as HTMLButtonElement | null;
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
            await navigator.clipboard.writeText(value);
            if (button) button.textContent = "Copied";
        } catch {
            try {
                const area = document.createElement("textarea");
                area.value = value;
                area.setAttribute("readonly", "");
                area.style.position = "fixed";
                area.style.left = "-10000px";
                area.style.top = "0";
                area.style.opacity = "0";
                document.body.append(area);
                area.focus();
                area.select();
                area.setSelectionRange(0, area.value.length);
                const ok = document.execCommand("copy");
                area.remove();
                if (!ok) throw new Error("Copy rejected");
                if (button) button.textContent = "Copied";
            } catch {
                if (button) button.textContent = "Select log";
            }
        }
        window.setTimeout(() => {
            if (button?.isConnected) button.textContent = "Copy all";
        }, 1800);
    };

    return (
        <div class="debug-panel">
            <div class="debug-toolbar">
                <strong>Debug output</strong>
                <span class="debug-spacer" />
                <button type="button" class="copy-button" on:click={copyAll}>Copy all</button>
            </div>
            <div class="component-log" style={this.scrolling ? "overflow-y: auto" : "overflow: hidden"}>
                <div class="log-content" />
            </div>
        </div>
    );
}
'''
css_body = r'''
:scope { grid-row:2; grid-column:1; display:grid; grid-template-rows:3rem minmax(0,1fr); grid-template-columns:minmax(0,1fr); width:100%; height:100%; min-height:0; min-width:0; overflow:hidden; box-sizing:border-box; background:var(--bg-sub); border-top:.1rem solid var(--surface4); font-family:var(--font-mono); line-height:1.25; }
.debug-toolbar { grid-row:1; grid-column:1; position:relative; z-index:2; display:flex; align-items:center; gap:.6rem; min-width:0; min-height:3rem; padding:.35rem .65rem; box-sizing:border-box; background:#17191d; border:2px solid var(--surface4); color:var(--fg); font-size:.85rem; }
.debug-spacer { flex:1 1 auto; }
.copy-button { flex:0 0 auto; min-width:5.2rem; min-height:2.1rem; padding:.35rem .7rem; border:1px solid var(--surface6); border-radius:999px; background:#30343a; color:#fff; font:inherit; cursor:pointer; touch-action:manipulation; }
.copy-button:active { background:#484e56; }
.component-log { grid-row:2; grid-column:1; min-width:0; min-height:0; width:100%; height:100%; overflow-x:auto; overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; touch-action:pan-x pan-y; scrollbar-gutter:stable; box-sizing:border-box; padding:.5rem; contain:none; }
.log-content { min-width:0; }
.log-content :global(.log) { min-height:1lh; white-space:pre-wrap; overflow-wrap:anywhere; word-break:break-word; }
.log-content :global(.log-error) { color:var(--error); }
.log-content :global(.log-warning) { color:var(--warning); }
.log-content :global(.log-default) { color:var(--fg); }
.log-content :global(.log-info) { color:var(--info); }
.log-content :global(.log-debug) { color:var(--fg4); }
@media(max-width:600px) { .debug-toolbar { gap:.35rem; padding:.35rem .45rem; font-size:.75rem; } .copy-button { min-width:4.8rem; padding:.3rem .55rem; font-size:.72rem; } .component-log { padding:.35rem; font-size:clamp(.62rem,1.9vw,.76rem); } }
'''
log += "\nLogView.style = css" + tick + css_body + tick + ";\n"
Path("upstream/frontend/src/ui/LogView.tsx").write_text(log)
print("Added timed startup stages and rebuilt the copyable, independently scrollable debug panel.")
