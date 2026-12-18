//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const i=r;return i[n]=t,{promise:i,promise_control:t}}function i(e){return e[n]}function s(e){e&&function(e){return void 0!==e[n]}(e)||Ve(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,m,f;function g(e){f=e}function p(e){if(Ue.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function h(e,...o){console.info(c+e,...o)}function b(e,...o){console.info(e,...o)}function w(e,...o){console.warn(c+e,...o)}function y(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}let v,_,A="",T=(new Date).valueOf();function x(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}if("string"==typeof r){if(Pe&&-1!==r.indexOf("keeping the worker alive for asynchronous operation"))return;if(0===r.indexOf("MONO_WASM: ")||0===r.indexOf("[MONO]")){const e=new Date;T!==e.valueOf()&&(A=e.toISOString().substring(11,23),T=e.valueOf()),r=`[${f} ${A}] ${r}`}}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){m.error(`proxyConsole failed: ${e}`)}}}function E(e,o,t){u=o,f=e,m={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",S),d.addEventListener("close",M),function(){for(const e of l)u[e]=x(`console.${e}`,j,!0)}()}function R(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&b(e),function(){for(const e of l)u[e]=x(`console.${e}`,m.log,!1)}(),d.removeEventListener("error",S),d.removeEventListener("close",M),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&m&&m.log(e)};t()}function j(e){d&&d.readyState===WebSocket.OPEN?d.send(e):m.log(e)}function S(e){m.error(`[${f}] proxy console websocket error: ${e}`,e)}function M(e){m.debug(`[${f}] proxy console websocket closed: ${e}`,e)}function D(){Ue.preferredIcuAsset=P(Ue.config);let e="invariant"==Ue.config.globalizationMode;if(!e)if(Ue.preferredIcuAsset)Ue.diagnosticTracing&&p("ICU data archive(s) available, disabling invariant mode");else{if("custom"===Ue.config.globalizationMode||"all"===Ue.config.globalizationMode||"sharded"===Ue.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw y(`ERROR: ${e}`),new Error(e)}Ue.diagnosticTracing&&p("ICU data archive(s) not available, using invariant globalization mode"),e=!0,Ue.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=Ue.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){h("failed to detect timezone, will fallback to UTC")}}function P(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Oe?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}const O=class{constructor(e){this.url=e}toString(){return this.url}};async function C(e){if(Ce&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,i=0;i<t.length;i++){const s=e.indexOf(t.charAt(i));-1!==s&&(r=o%4?64*r+s:s,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Se){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(Ue.modulesUniqueQuery=o.substring(t)),Ue.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),Ue.scriptDirectory=(n=Ue.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",Ue.locateFile=e=>"URL"in globalThis&&globalThis.URL!==O?new URL(e,Ue.scriptDirectory).toString():N(e)?e:Ue.scriptDirectory+e,Ue.fetch_like=I,Ue.out=console.log,Ue.err=console.error,Ue.onDownloadResourceProgress=e.onDownloadResourceProgress,Oe&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?Ue.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(Ue.isChromium=e.userAgent.includes("Chrome"),Ue.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=O)}async function I(e,o){try{const t="function"==typeof globalThis.fetch;if(Se){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});v||(_=await import(/*! webpackIgnore: true */"url"),v=await import(/*! webpackIgnore: true */"fs")),n&&(e=_.fileURLToPath(e));const r=await v.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const k=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,U=/[a-zA-Z]:[\\/]/;function N(e){return Se||Ce?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||U.test(e):k.test(e)}let L,$=0;const z=[],W=[],F=new Map,B={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},V={...B,"js-module-library-initializer":!0},J={...B,dotnetwasm:!0,heap:!0,manifest:!0},q={...V,manifest:!0},H={...V,dotnetwasm:!0},Q={dotnetwasm:!0,symbols:!0},Z={...V,dotnetwasm:!0,symbols:!0},G={symbols:!0};function K(e){return!("icu"==e.behavior&&e.name!=Ue.preferredIcuAsset)}function X(e,o,t){null!=o||(o=[]),Ve(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,Y(n),e.push(n),n}function Y(e){J[e.behavior]&&F.set(e.behavior,e)}function ee(e){Ve(J[e],`Unknown single asset behavior ${e}`);const o=F.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=Ue.locateFile(o.name),B[o.behavior]){const e=pe(o);e?("string"!=typeof e&&Ve(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=de(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function oe(e){const o=ee(e);return Ve(o,`Single asset for ${e} not found`),o}let te=!1;async function ne(){var e;if(!te){te=!0,Ue.diagnosticTracing&&p("mono_download_assets");try{const o=[],t=[],n=!Pe&&"0"!==(null===(e=Ue.config.environmentVariables)||void 0===e?void 0:e.MONO_WASM_WEBCIL_RANGE)&&[...z,...W].some(e=>"assembly"===e.behavior&&e.name.endsWith(".wasm")),r=[],i=(e,o)=>{!Z[e.behavior]&&K(e)&&Ue.expected_instantiated_assets_count++,!H[e.behavior]&&K(e)&&(Ue.expected_downloaded_assets_count++,o.push(ae(e)))};for(const e of z)i(e,o);for(const e of W)i(e,t);Ue.allDownloadsQueued.promise_control.resolve(),Promise.all([...o,...t]).then(()=>{Ue.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e}),await Ue.runtimeModuleLoaded.promise;const s=async e=>{const o=await e;if(Q[o.behavior])return"symbols"===o.behavior&&(await ke.instantiate_symbols_asset(o),he(o)),void++Ue.actual_downloaded_assets_count;if(o.buffer){if(!Z[o.behavior]){o.buffer&&"object"==typeof o.buffer||Ve(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&Ve(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,r=new Uint8Array(t);he(o);let i=null;n&&"assembly"===o.behavior&&r.length>8&&0===r[0]&&97===r[1]&&115===r[2]&&109===r[3]&&(i=WebAssembly.compile(r).then(e=>WebAssembly.Module.exports(e).some(e=>"getWebcilRange"===e.name)?e:null,()=>null)),await ke.beforeOnRuntimeInitialized.promise,await ke.afterInstantiateWasm.promise;const s=i?await i:null;s&&await ke.instantiate_webcil_range_asset(o,e,s)||ke.instantiate_asset(o,e,r)}}else o.isOptional||Ve(!1,"Expected asset to have the downloaded buffer"),!H[o.behavior]&&K(o)&&Ue.expected_downloaded_assets_count--,!Z[o.behavior]&&K(o)&&Ue.expected_instantiated_assets_count--},a=[],l=[],c=e=>{const o=s(e);return r.push(e.then(e=>"assembly"===e.behavior?o:void 0,()=>{})),o};for(const e of o)a.push(c(e));for(const e of t)l.push(c(e));n?Promise.all(r).catch(()=>{}).then(()=>ke.afterWebcilRange.promise_control.resolve()):ke.afterWebcilRange.promise_control.resolve(),Promise.all(a).then(()=>{Pe||ke.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e}),Promise.all(l).then(async()=>{Pe||(await ke.coreAssetsInMemory.promise,ke.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw Ue.err("Error in mono_download_assets: "+e),eo(1,e),e})}catch(e){throw Ue.err("Error in mono_download_assets: "+e),e}}}let re=!1;function ie(){if(re)return;re=!0;const e=Ue.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&Ve(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&Ve(!1,"asset behavior must be known string"),"string"!=typeof o.name&&Ve(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&Ve(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&Ve(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&Ve(!1,"asset pendingDownload could be object"),o.isCore?z.push(o):W.push(o),Y(o);else if(e.resources){const t=e.resources;t.wasmNative||Ve(!1,"resources.wasmNative must be defined"),t.jsModuleNative||Ve(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||Ve(!1,"resources.jsModuleRuntime must be defined"),X(W,t.wasmNative,"dotnetwasm"),X(o,t.jsModuleNative,"js-module-native"),X(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&X(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,z.push(n)):W.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&Ue.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=P(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=be(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||W.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...z,...W,...o]}async function se(e){const o=await ae(e);return await o.pendingDownloadInternal.response,o.buffer}async function ae(e){try{return await le(e)}catch(o){if(!Ue.enableDownloadRetry)throw o;if(Ce||Se)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;if(o&&404==o.status)throw o;e.pendingDownloadInternal=void 0,await Ue.allDownloadsQueued.promise;try{return Ue.diagnosticTracing&&p(`Retrying download '${e.name}'`),await le(e)}catch(o){return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),Ue.diagnosticTracing&&p(`Retrying download (2) '${e.name}' after delay`),await le(e)}}}async function le(e){for(;L;)await L.promise;try{++$,$==Ue.maxParallelDownloads&&(Ue.diagnosticTracing&&p("Throttling further parallel downloads"),L=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&Ue.config.remoteSources?Ue.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ce(e,n);e.name===o?Ue.diagnosticTracing&&p(`Attempting to download '${o}'`):Ue.diagnosticTracing&&p(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=fe(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&Ue.config.ignorePdbLoadErrors;if(t||Ve(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}h(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);return o?(Q[e.behavior]||(e.buffer=await o.arrayBuffer(),++Ue.actual_downloaded_assets_count),e):e}finally{if(--$,L&&$==Ue.maxParallelDownloads-1){Ue.diagnosticTracing&&p("Resuming more parallel downloads");const e=L;L=void 0,e.promise_control.resolve()}}}function ce(e,o){let t;return null==o&&Ve(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=de(Ue.locateFile(t),e.behavior)),t&&"string"==typeof t||Ve(!1,"attemptUrl need to be path or url string"),t}function de(e,o){return Ue.modulesUniqueQuery&&q[o]&&(e+=Ue.modulesUniqueQuery),e}let ue=0;const me=new Set;function fe(e){try{e.resolvedUrl||Ve(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(Ue.loadBootResource){const t=pe(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:Ue.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!Ue.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),Ue.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return me.add(e.name),t.response.then(()=>{"assembly"==e.behavior&&Ue.loadedAssemblies.push(e.name),ue++,Ue.onDownloadResourceProgress&&Ue.onDownloadResourceProgress(ue,me.size)}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const ge={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function pe(e){var o;if(Ue.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=ge[e.behavior];if(r){const o=Ue.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&Ve(!1,"url must be a string"),!N(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function he(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function be(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function we(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=de(Ue.locateFile(o),"js-module-library-initializer");Ue.diagnosticTracing&&p(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}Ue.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){w(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function ye(e,o){if(!Ue.libraryInitializers)return;const t=[];for(let n=0;n<Ue.libraryInitializers.length;n++){const r=Ue.libraryInitializers[n];r.exports[e]&&t.push(ve(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function ve(e,o,t){try{await t()}catch(t){throw w(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),eo(1,t),t}}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=Te(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function Ae(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=_e(e.config,t.config)),Object.assign(e,t)}function Te(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function xe(){const e=Ue.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){Ue.diagnosticTracing&&p("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}Te(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Ie),e.applicationEnvironment||(e.applicationEnvironment="Production"),Number.isInteger(e.pthreadPoolInitialSize)||(e.pthreadPoolInitialSize=7),Number.isInteger(e.pthreadPoolUnusedSize)||(e.pthreadPoolUnusedSize=1),null==e.jsThreadBlockingMode&&(e.jsThreadBlockingMode="PreventSynchronousJSExport"),void 0===e.environmentVariables.MONO_SLEEP_ABORT_LIMIT&&(e.environmentVariables.MONO_SLEEP_ABORT_LIMIT="5000"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),ke.diagnosticTracing=Ue.diagnosticTracing=!!e.diagnosticTracing,ke.waitForDebugger=e.waitForDebugger,Ue.maxParallelDownloads=e.maxParallelDownloads||Ue.maxParallelDownloads,Ue.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:Ue.enableDownloadRetry}let Ee=!1;async function Re(e){var o;if(Ee)await Ue.afterConfigLoaded.promise;else try{if(Ee=!0,xe(),await we(null===(o=Ue.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await ye("onRuntimeConfigLoaded",[Ue.config]),e.onConfigLoaded)try{await e.onConfigLoaded(Ue.config,Le),xe()}catch(e){throw y("onConfigLoaded() failed",e),e}xe(),Ue.afterConfigLoaded.promise_control.resolve(Ue.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw Ue.config=e.config=Object.assign(Ue.config,{message:t,error:o,isError:!0}),eo(1,new Error(t)),o}}function je(){return!!globalThis.navigator&&(Ue.isChromium||Ue.isFirefox)}const Se="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,Me="function"==typeof importScripts,De=Me&&"undefined"!=typeof dotnetSidecar,Pe=Me&&!De,Oe="object"==typeof window||Me&&!Se,Ce=!Oe&&!Se,Ie="/";let ke={},Ue={},Ne={},Le={},$e={},ze=!1;const We={},Fe={config:We},Be={mono:{},binding:{},internal:$e,module:Fe,loaderHelpers:Ue,runtimeHelpers:ke,diagnosticHelpers:Ne,api:Le};function Ve(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);y(t,n),ke.nativeAbort(n)}function Je(){return void 0!==Ue.exitCode}function qe(){return ke.runtimeReady&&!Je()}function He(){Je()&&Ve(!1,`.NET runtime already exited with ${Ue.exitCode} ${Ue.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe?ke.runtimeReady||Ve(!1,"The WebWorker is not attached to the runtime. See https://github.com/dotnet/runtime/blob/main/src/mono/wasm/threads.md#JS-interop-on-dedicated-threads"):ke.runtimeReady||Ve(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function Qe(){Oe&&(globalThis.addEventListener("unhandledrejection",to),globalThis.addEventListener("error",no))}let Ze,Ge;function Ke(){Ze=Fe.onAbort,Ge=Fe.onExit,Fe.onAbort=Ye,Fe.onExit=Xe}function Xe(e){Ge&&Ge(e),eo(e,Ue.exitReason)}function Ye(e){var o;if(Ze&&Ze(e||Ue.exitReason),(null===(o=Ue.config)||void 0===o?void 0:o.dumpThreadsOnNonZeroExit)&&ke.mono_wasm_print_thread_dump&&void 0===Ue.exitCode)try{ke.mono_wasm_print_thread_dump()}catch(e){}eo(1,e||Ue.exitReason)}function eo(e,o){var t,n;const r=o&&"object"==typeof o;e=r&&"number"==typeof o.status?o.status:void 0===e?-1:e;const i=r&&"string"==typeof o.message?o.message:""+o;(o=r?o:ke.ExitStatus?function(e,o){const t=new ke.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,i):new Error("Exit with code "+e+" "+i)).status=e,o.message||(o.message=i);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const a=!!o.silent;if(o.silent=!0,Je())Ue.diagnosticTracing&&p("mono_exit called after exit");else{try{Fe.onAbort==Ye&&(Fe.onAbort=Ze),Fe.onExit==Xe&&(Fe.onExit=Ge),Oe&&(globalThis.removeEventListener("unhandledrejection",to),globalThis.removeEventListener("error",no)),ke.runtimeReady?(ke.jiterpreter_dump_stats&&ke.jiterpreter_dump_stats(!1),0===e&&(null===(t=Ue.config)||void 0===t?void 0:t.interopCleanupOnExit)&&ke.forceDisposeProxies(!0,!0),0!==e&&(null===(n=Ue.config)||void 0===n?void 0:n.dumpThreadsOnNonZeroExit)&&ke.dumpThreads()):(Ue.diagnosticTracing&&p(`abort_startup, reason: ${o}`),function(e){Ue.allDownloadsQueued.promise_control.reject(e),Ue.allDownloadsFinished.promise_control.reject(e),Ue.afterConfigLoaded.promise_control.reject(e),Ue.wasmCompilePromise.promise_control.reject(e),Ue.runtimeModuleLoaded.promise_control.reject(e),ke.dotnetReady&&(ke.dotnetReady.promise_control.reject(e),ke.afterInstantiateWasm.promise_control.reject(e),ke.afterPreRun.promise_control.reject(e),ke.beforeOnRuntimeInitialized.promise_control.reject(e),ke.afterOnRuntimeInitialized.promise_control.reject(e),ke.afterPostRun.promise_control.reject(e))}(o))}catch(e){w("mono_exit A failed",e)}try{a||(function(e,o){if(0!==e&&o){const e=ke.ExitStatus&&o instanceof ke.ExitStatus?p:y;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(ke.stringify_as_error_with_stack?ke.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Pe&&Ue.config&&(Ue.config.logExitCode?Ue.config.forwardConsole?R("WASM EXIT "+e):b("WASM EXIT "+e):Ue.config.forwardConsole&&R())}(e,o),function(e){if(Oe&&!Pe&&Ue.config&&Ue.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){w("mono_exit B failed",e)}Ue.exitCode=e,Ue.exitReason||(Ue.exitReason=o),!Pe&&ke.runtimeReady&&Fe.runtimeKeepalivePop()}if(Ue.config&&Ue.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Se)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const i=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),i]),clearTimeout(r)}catch(e){y(`flushing std* streams failed: ${e}`)}}()}finally{oo(e,o)}})(),o;oo(e,o)}function oo(e,o){if(Pe&&ke.runtimeReady&&ke.nativeAbort)throw ke.nativeAbort(o),o;if(ke.runtimeReady&&ke.nativeExit)try{ke.nativeExit(e)}catch(e){!ke.ExitStatus||e instanceof ke.ExitStatus||w("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Oe)throw Se?process.exit(e):ke.quit&&ke.quit(e,o),o}function to(e){ro(e,e.reason,"rejection")}function no(e){ro(e,e.error,"error")}function ro(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(y("Unhandled error:",o),eo(1,o))}catch(e){}}!function(n){if(ze)throw new Error("Loader module already loaded");ze=!0,ke=n.runtimeHelpers,Ue=n.loaderHelpers,Ne=n.diagnosticHelpers,Le=n.api,$e=n.internal,Object.assign(Le,{INTERNAL:$e,invokeLibraryInitializers:ye}),Object.assign(n.module,{config:_e(We,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"87820a2263feb48102715dc685e23e99030fa019",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Je,is_runtime_running:qe,assert_runtime_running:He,mono_exit:eo,createPromiseController:r,getPromiseController:i,assertIsControllablePromise:s,mono_download_assets:ne,resolve_single_asset_path:oe,setup_proxy_console:E,set_thread_prefix:g,installUnhandledErrorHandler:Qe,retrieve_asset_download:se,invokeLibraryInitializers:ye,isDebuggingSupported:je,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(ke,a),Object.assign(Ue,l)}(Be);let io,so,ao,lo=!1,co=!1;async function uo(e){if(!co){if(co=!0,Oe&&Ue.config.forwardConsole&&void 0!==globalThis.WebSocket&&E("main",globalThis.console,globalThis.location.origin),Fe||Ve(!1,"Null moduleConfig"),Ue.config||Ve(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Be.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(Fe,o),Ae(Fe,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");Ae(Fe,e)}await C(Fe)}}async function mo(e){return await uo(e),Ue.config.exitOnUnhandledError&&Qe(),Ke(),async function(){var e;await Re(Fe),ie();const o=fo();(async function(){try{const e=oe("dotnetwasm");await ae(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||Ve(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Oe&&"application/wasm"!==t&&w('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();Ue.diagnosticTracing&&p("instantiate_wasm_module buffered"),n=Ce?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,Ue.wasmCompilePromise.promise_control.resolve(n)}catch(e){Ue.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),function(){const e=[];for(let o=0;o<Ue.config.pthreadPoolInitialSize;o++){const o=Ue.workerNextNumber++,t=new Worker(Ue.scriptUrl,{name:"dotnet-worker-"+o.toString().padStart(3,"0"),type:"module"});t.info={workerNumber:o,pthreadId:0,reuseCount:0,updateCount:0,threadPrefix:"          -    ",threadName:"emscripten-pool"},t.queue=[],t.handler=e=>t.queue.push(e),t.addEventListener("message",t.handler),e.push(t)}Ue.loadingWorkers.promise_control.resolve(e)}(),await ne()}catch(e){eo(1,e)}},0);const t=await Promise.all(o);return await go(t),await ke.dotnetReady.promise,await we(null===(e=Ue.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await ye("onRuntimeReady",[Be.api]),Le}()}function fo(){const e=oe("js-module-runtime"),o=oe("js-module-native");if(io&&so)return[io,so,ao];"object"==typeof e.moduleExports?io=e.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),io=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?so=o.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),so=import(/*! webpackIgnore: true */o.resolvedUrl));const t=ee("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?ao=t.moduleExports:(Ue.diagnosticTracing&&p(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),ao=import(/*! webpackIgnore: true */t.resolvedUrl))),[io,so,ao]}async function go(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:i,setRuntimeGlobals:s,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];s(Be),o(Be),c&&c.setRuntimeGlobals(Be),await n(Fe),Ue.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(Fe,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:i,passEmscriptenInternals:a}}),Fe)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Pe&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{e.data.webcilModules&&(globalThis.__monoWebcilModules=e.data.webcilModules),function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);Fe.config=o,Fe.wasmModule=e.wasmModule,Fe.wasmMemory=e.wasmMemory,Fe.handlers=e.handlers,lo?Ue.diagnosticTracing&&p("mono config already received"):(_e(Ue.config,o),ke.monoThreadInfo=t,xe(),Ue.diagnosticTracing&&p("mono config received"),lo=!0,Ue.afterConfigLoaded.promise_control.resolve(Ue.config),Oe&&o.forwardConsole&&void 0!==globalThis.WebSocket&&Ue.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await Ue.afterConfigLoaded.promise,function(){const e=Ue.config;e.assets||Ve(!1,"config.assets must be defined");for(const o of e.assets)Y(o),G[o.behavior]&&W.push(o)}(),await C(Fe);const e=fo(),o=await Promise.all(e);return globalThis.name="em-pthread",await go(o),Ue.config.exitOnUnhandledError&&Qe(),Ke(),Oe&&Ue.config.forwardConsole&&void 0!==globalThis.WebSocket&&E("main",globalThis.console,globalThis.location.origin),await ne(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:Fe.handlers,wasmMemory:Fe.wasmMemory,wasmModule:Fe.wasmModule}})),Fe}().catch(e=>eo(1,e));const po=new class{withModuleConfig(e){try{return Ae(Fe,e),this}catch(e){throw eo(1,e),e}}withInterpreterPgo(e,o){try{return _e(We,{interpreterPgo:e,interpreterPgoSaveDelay:o}),We.runtimeOptions?We.runtimeOptions.push("--interp-pgo-recording"):We.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw eo(1,e),e}}withConfig(e){try{return _e(We,e),this}catch(e){throw eo(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||Ve(!1,"must be directory path"),_e(We,{virtualWorkingDirectory:e}),this}catch(e){throw eo(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,_e(We,{environmentVariables:t}),this}catch(e){throw eo(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||Ve(!1,"must be dictionary object"),_e(We,{environmentVariables:e}),this}catch(e){throw eo(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&Ve(!1,"must be boolean"),_e(We,{diagnosticTracing:e}),this}catch(e){throw eo(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||Ve(!1,"must be number"),_e(We,{debugLevel:e}),this}catch(e){throw eo(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||Ve(!1,"must be array of strings"),_e(We,{applicationArguments:e}),this}catch(e){throw eo(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||Ve(!1,"must be array of strings"),We.runtimeOptions?We.runtimeOptions.push(...e):We.runtimeOptions=e,this}catch(e){throw eo(1,e),e}}withMainAssembly(e){try{return _e(We,{mainAssemblyName:e}),this}catch(e){throw eo(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw eo(1,e),e}}withApplicationEnvironment(e){try{return _e(We,{applicationEnvironment:e}),this}catch(e){throw eo(1,e),e}}withApplicationCulture(e){try{return _e(We,{applicationCulture:e}),this}catch(e){throw eo(1,e),e}}withResourceLoader(e){try{return Ue.loadBootResource=e,this}catch(e){throw eo(1,e),e}}async download(){try{await async function(){uo(Fe),await Re(Fe),ie(),D(),ne(),await Ue.allDownloadsFinished.promise}()}catch(e){throw eo(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await mo(Fe),Be.api}()),this.instance}catch(e){throw eo(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return Fe.config||Ve(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw eo(1,e),e}}async runMain(){try{return Fe.config||Ve(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw eo(1,e),e}}},ho=eo,bo=mo;Ce||"function"==typeof globalThis.URL||Ve(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&Ve(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||Ve(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Ce||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||Ve(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Ce||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||Ve(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Se&&"function"!=typeof process.exit&&Ve(!1,"This engine doesn't support process.exit. Please use a modern version."),(Ce||Se)&&Ve(!1,"This build of dotnet is multi-threaded, it doesn't support shell environments like V8 or NodeJS."),void 0===globalThis.SharedArrayBuffer&&Ve(!1,"SharedArrayBuffer is not enabled on this page. Please use a modern browser and set Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy http headers."),"function"!=typeof globalThis.EventTarget&&Ve(!1,"This browser/engine doesn't support EventTarget API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),po.withConfig(/*json-start*/{
  "mainAssemblyName": "IkvmWasm",
  "resources": {
    "hash": "sha256-Gwr80TTggXhEj4mFR2ZFd71uXCB+PGK2rAbH8/NrNC0=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.g040ziseen.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.2xkv7ka6uy.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.60rt077w8m.wasm",
        "hash": "sha256-CuZOYeO5eufnXHCEzN3E6vchr+imZ+bTbYqkIVV3l/0=",
        "cache": "force-cache"
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.5lgyv9xn0b.dat",
        "hash": "sha256-eZuX0pntrUwNrAmFCMwpxJjFA3/Myi/rW2x9mEZ+Mbg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.xyuimhy3ww.dat",
        "hash": "sha256-SQcxb+bdx2UXUCU9tFdOWCr4Ctk64xghCnr0JGLWWKQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.h0en30vv0c.dat",
        "hash": "sha256-T8YllylpxyWp9Aq4AiF+BMAxKXqYyzWB9RA5RqY19vs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "payloadSize": 53328,
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.sxxuhv7gfh.wasm",
        "hash": "sha256-UARk7VzZKdFQYijIQKNqLypN607nIIQxhvth2nCQeik=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 102480,
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.3buxnrn7hz.wasm",
        "hash": "sha256-UfXvjFeOs2i8gY3dosdqEdAfIOwDAbhzMxUdNlSHF/4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5460560,
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.j8jssc1seu.wasm",
        "hash": "sha256-nVNqJsy+Tlmc7u+q38bkN/br76GrYuWzYz6a8Z9fQAE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 98896,
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.exstj6veg2.wasm",
        "hash": "sha256-To3B7u/04Xu01hIWjMaifP0wFcMck3kZOjbrPoqyOOM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55888,
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.wd7s1dh6bq.wasm",
        "hash": "sha256-nGYPkZrjhlPShQZy2b9QKh3JDPdsF/PnZpEIdCYPgzo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.ThreadPool.wasm",
        "name": "System.Threading.ThreadPool.pbl2uhtoqf.wasm",
        "hash": "sha256-dWrYLQUiMVZCLY+1/AyQo8tqFi9STUx92xBbQq17KWA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 34384,
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.4m0ebvwsis.wasm",
        "hash": "sha256-nMGAEFvarCQp2waqgXdLgmcuKpioOkgr86TV5ob0Z8Y=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "payloadSize": 899152,
        "virtualPath": "IKVM.ByteCode.wasm",
        "name": "IKVM.ByteCode.g3yyu6lc1u.wasm",
        "hash": "sha256-HOcpDtSMKhxC0vP9jtOWI1Whv+G2umhyHx4eSsf4NOs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 781904,
        "virtualPath": "IKVM.CoreLib.wasm",
        "name": "IKVM.CoreLib.htdc71u46l.wasm",
        "hash": "sha256-C0Si2c9NTN/gyVAe8Suyio6XSQ4+MwwdmABwZ+dOtxI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 86272592,
        "virtualPath": "IKVM.Java.wasm",
        "name": "IKVM.Java.7hrtt3amxm.wasm",
        "hash": "sha256-W3k1/6nTIV1n0iu2gmt/Dld+sPt1b615zCuyYRkmmSA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1237056,
        "virtualPath": "IKVM.Runtime.wasm",
        "name": "IKVM.Runtime.teez89k8do.wasm",
        "hash": "sha256-tT8SXxmdHxEnNZi7vFxX2ueNbKKpMDwFukp7wjJFTXY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 103504,
        "virtualPath": "IkvmWasm.wasm",
        "name": "IkvmWasm.r9rcagdegi.wasm",
        "hash": "sha256-D++W78YDVqFz9TAvalxWrWjxz7rg8/Yy2hwOHfhdSj0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 300624,
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.w93sfqq883.wasm",
        "hash": "sha256-lLYWJlwBmGNdZYUm9z5XybJ27ureeNAsXD+durWph2o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32848,
        "virtualPath": "Microsoft.Extensions.Caching.Abstractions.wasm",
        "name": "Microsoft.Extensions.Caching.Abstractions.9ewc19kver.wasm",
        "hash": "sha256-/2vMh2yN/W+FZCEycRuah02rUG1QqLQ4L0bhlSGY0B8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.2g4eemqovh.wasm",
        "hash": "sha256-/mvECTSktBn4FPa1vVtIWpzd0EiCuNYsQZ2Fq4Cr/ww=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 56912,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.2jq3uzyblt.wasm",
        "hash": "sha256-DtNN3p+YmqlQBhzji034aGkgNtJWRoCEu0xQSuvWMhw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.y2solo5jd0.wasm",
        "hash": "sha256-KknCBbk7mPdGrEufDfLKPNgxETPlob6cn5+1EHDyM1Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.9hi8pzlgvj.wasm",
        "hash": "sha256-c3tp96L/loar0M9tKzxvKlvNsObgG38/mkW37EuUKwQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22096,
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.hj126zi8kh.wasm",
        "hash": "sha256-TcYo+qJFQPdoxZ+N9X47w2dAc/22JaLqXeYvj7Zzvmg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 56400,
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.idrhhnm9v3.wasm",
        "hash": "sha256-1rGrPXA8AXx5W7zpNtKMJ30lmv7oBA6bHn5UdQRhrDU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 97872,
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.guogl48gnp.wasm",
        "hash": "sha256-ONm3s924OWeZ9hC/uGS0BCHTlpej6fhbRKb8IGY1RXI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 35408,
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.05pmlq653n.wasm",
        "hash": "sha256-xKXP+F+HgF1c2uIBPVlRaO8V8jxYe3xzGTebGvmg3rY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 418384,
        "virtualPath": "Microsoft.VisualBasic.Core.wasm",
        "name": "Microsoft.VisualBasic.Core.wkni0n5itg.wasm",
        "hash": "sha256-4NNqKeyegWcJlz49YhzbtJosuX78B578S/64mr6FDRA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "Microsoft.VisualBasic.wasm",
        "name": "Microsoft.VisualBasic.n74tmgokuu.wasm",
        "hash": "sha256-k1B/Nq0e3DQNGYaq/qCO+oocZaTTWZp+pFoMD9iR3WQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Microsoft.Win32.Primitives.wasm",
        "name": "Microsoft.Win32.Primitives.boioxome3t.wasm",
        "hash": "sha256-dYpHB3noTE/Q8v/StQVb8nO5hg7X4UMclYhyuaHV94Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.f3tzpiq326.wasm",
        "hash": "sha256-9eDJkw3bvAe5bRvKM5JDwdpR9es63naEeMNv7hBTEzE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.AppContext.wasm",
        "name": "System.AppContext.u1n6dr4pz4.wasm",
        "hash": "sha256-zkwLWwfCKsfJ5V0jziDHYIY6SeSRWBiPGGFkY5YDF08=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Buffers.wasm",
        "name": "System.Buffers.x5mrj8nxt5.wasm",
        "hash": "sha256-C5ReXm+DwbqklEkKKRI/K0lnjhmPrJjnsdY6KvGRH08=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 242256,
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.jp9nf3nqrk.wasm",
        "hash": "sha256-GSR35vgadq3eYCFsboTzZSC1Ppiy2JebTxB5T3PaZ3A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 37456,
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.20g01te2fn.wasm",
        "hash": "sha256-/hl3QGqn+fawKnYdZlb0dCXtdRze5w0tTAIFwngv0nY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 37456,
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.etwuxowx86.wasm",
        "hash": "sha256-Xp10PK54TcTufKhTo8BBNKj+Ku3/ikiVnrT1VUgM3bM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 109136,
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.np3s7swun3.wasm",
        "hash": "sha256-NScOJsSLrvHjPv6eQNnucJkVMDixc6rXs9M+8C9kAMc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.ComponentModel.DataAnnotations.wasm",
        "name": "System.ComponentModel.DataAnnotations.y9t825c4nm.wasm",
        "hash": "sha256-Nnwrp9TaeCh2ezlXCmcOTziKJCpPIQO1cEcqv95E3Wc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15952,
        "virtualPath": "System.ComponentModel.EventBasedAsync.wasm",
        "name": "System.ComponentModel.EventBasedAsync.n9ujewtgxg.wasm",
        "hash": "sha256-BcJ8PS2drRnBWrkiD+VIJ+m94xYF2K0CMfQQjnPb3R0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.3aqdy22jeb.wasm",
        "hash": "sha256-S1AtJItyRqQe0PlCQKnra1w5MvRbjc/TD2ovoqfEUgw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 307280,
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.sl1dis2rlm.wasm",
        "hash": "sha256-YGuM8mNNYncZ/TlIOoUZhTljvAg/7okXY/TwObxiLgA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.gg0ceyj8b0.wasm",
        "hash": "sha256-sKx7enFhNl6fKQOG+abGHntLNxXYzC1JWocvcKkaZEk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8784,
        "virtualPath": "System.Configuration.wasm",
        "name": "System.Configuration.nzrpcrbx3m.wasm",
        "hash": "sha256-Dd7zvkpr11qc6ygaPwk65lTQrGkxIxcTzgFpgwk9cj0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 43088,
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.39me804stn.wasm",
        "hash": "sha256-J7BLuA5H9iNXS5cxz1ntVq0AtMZaz1noMvEZjPzWqzg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12368,
        "virtualPath": "System.Core.wasm",
        "name": "System.Core.13ehnyq5l1.wasm",
        "hash": "sha256-jYBLgHJwclNyF7aFMC0rmIFq7g7QKwLhi5KVOhSNSo8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1007184,
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.pvu0j8a0t4.wasm",
        "hash": "sha256-q7B/AeImwRSwA+3bStfX/aDci05pvF7JSPnLMM0AVxY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Data.DataSetExtensions.wasm",
        "name": "System.Data.DataSetExtensions.grxy68rzjb.wasm",
        "hash": "sha256-lMoPvEj2vNnvU7OVwSKkJ90J3OBG0o8ZGg1zI1x8qFM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14416,
        "virtualPath": "System.Data.wasm",
        "name": "System.Data.3o9vlntucf.wasm",
        "hash": "sha256-s4M9mPypvGUGlPD3h2IamyO1gs4D65Nk+80Kk0f7YPg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Contracts.wasm",
        "name": "System.Diagnostics.Contracts.9qns0asw0o.wasm",
        "hash": "sha256-IY+8F9uyKdhgFnmyzz83oyvDuTqS1TF8tv8TMaW8/vs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Diagnostics.Debug.wasm",
        "name": "System.Diagnostics.Debug.ynlulty4mb.wasm",
        "hash": "sha256-0k0Q/TCGyIveM/ECzNXUflswi30EbIQDtbyhzO6At5Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 198224,
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.u2nx4kyh1d.wasm",
        "hash": "sha256-6lhFENo+gHO+D7YLW9cLRBoH69pY5//sFkZ9Q8e/Pzc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Diagnostics.FileVersionInfo.wasm",
        "name": "System.Diagnostics.FileVersionInfo.jk0gvmuujg.wasm",
        "hash": "sha256-410Sd2hApc0ymSXut2nRHOVdwH+ix/0jXwI75KdVfuo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 58448,
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.macqheoagj.wasm",
        "hash": "sha256-vmm/xIL3xP4TaS+KJQjJK50OOezkCcTmYMh5yZFG8C8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15440,
        "virtualPath": "System.Diagnostics.StackTrace.wasm",
        "name": "System.Diagnostics.StackTrace.zohxeg2nmy.wasm",
        "hash": "sha256-LTpzse+qyVfmejpEFmb1ETiN1UrLIJ66qZbnhUXGvys=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.335waiv9r3.wasm",
        "hash": "sha256-v+Owr82jFdYm9CpOLFqnYWM3MFWnc3JcmU07IvuFITs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Diagnostics.Tools.wasm",
        "name": "System.Diagnostics.Tools.k5a8bskz0i.wasm",
        "hash": "sha256-aMCxgQCBBJ0c/mZvCTF6TBe+gDdoPndltaGaGOEFzVU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 48208,
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.zufbv15d12.wasm",
        "hash": "sha256-C9i6Cmj/E78VS47nFyLoMfIti6TCGOfDd+9YgD6+CxU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.0f52pa0lz4.wasm",
        "hash": "sha256-7Ojqf+QA+60QLI4IjAv8OVciEjRrU2W7nDv0HrO5nFc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 54352,
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.ti9c0kj663.wasm",
        "hash": "sha256-NTtjIxd7ib0oWyfkVQOoS9mJL1JwPWkqzzGgxJn8Lhk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.f0icu3uszz.wasm",
        "hash": "sha256-0W801BYmMoT/50/8vkAWyWpP5KkS5m65DCkjXP8hgok=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Dynamic.Runtime.wasm",
        "name": "System.Dynamic.Runtime.nx0zwu6m5i.wasm",
        "hash": "sha256-eyf97pLAMclvw1RJ0jwF8+OnDjbNZN+TK7hQV/JRLMk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 96848,
        "virtualPath": "System.Formats.Asn1.wasm",
        "name": "System.Formats.Asn1.n2guavrtvh.wasm",
        "hash": "sha256-IT3ZNodofDHsmD6iF//Blr1UdytrzlgEnN6myxtTp0Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 30288,
        "virtualPath": "System.Formats.Tar.wasm",
        "name": "System.Formats.Tar.255il6pyre.wasm",
        "hash": "sha256-hge3f9qZbpJJvAHCC8FGfsyOXY5oSWEp8V38B4/vqZI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.Calendars.wasm",
        "name": "System.Globalization.Calendars.lvnzu9i33x.wasm",
        "hash": "sha256-XxqF4S/GxDnysko4pkEUFRf8ScABxW6EErdb3uWRDLM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.Extensions.wasm",
        "name": "System.Globalization.Extensions.5l1dnzcmck.wasm",
        "hash": "sha256-t5MqMB8PEXX+bH4G4/emzVJ5HaONIhAzcopFhZT38Pg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.wasm",
        "name": "System.Globalization.y0boeuurrb.wasm",
        "hash": "sha256-Lgzdl8S17yveZiKf6gRS0nW9i5FifTyRzmrRefbN1HE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.IO.Compression.Brotli.wasm",
        "name": "System.IO.Compression.Brotli.sizciccbd0.wasm",
        "hash": "sha256-LD9bvNE3KHrB11UwB4LcY/yP+sS7ZTCkioHFv7QLFaM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.Compression.FileSystem.wasm",
        "name": "System.IO.Compression.FileSystem.kbwjm53g1i.wasm",
        "hash": "sha256-oJu+DTL0/9a2wszH9QTT9JmOD8s+3n0zqQ/ULIYH6Co=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 56400,
        "virtualPath": "System.IO.Compression.ZipFile.wasm",
        "name": "System.IO.Compression.ZipFile.7yqos5wgo6.wasm",
        "hash": "sha256-kZH1tnHQZcqHUXtBFiK9A325py6vYL3ZdPSBWyaSl9I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 210512,
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.ixrr2qknqe.wasm",
        "hash": "sha256-JrDCP/lBv7dfBovTzVMGWA3iE0d+zjL6iZLLP9IUdEI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21584,
        "virtualPath": "System.IO.FileSystem.AccessControl.wasm",
        "name": "System.IO.FileSystem.AccessControl.5b9j9mq9o5.wasm",
        "hash": "sha256-H6kto7S2yU6uZuBP7Xg6NONfx4yLa6Qd9CoQDNSe7k0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13392,
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.qds85rj51d.wasm",
        "hash": "sha256-Ut2/FeliaDH4l7ivtU4iPwmDHUX0P93UD8LmWTVle/o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.FileSystem.Primitives.wasm",
        "name": "System.IO.FileSystem.Primitives.fg47pecbfo.wasm",
        "hash": "sha256-sbx0Xzj3/fT4ffI9NruC1/qZBzCKbaI9OgzDwxXjgx4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.zsmc9gnzvu.wasm",
        "hash": "sha256-jejhbUBU8Mn+3RFYoZl5HRYeuxy1ZgYBT1H6d7+0H2E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.FileSystem.wasm",
        "name": "System.IO.FileSystem.lo3v3xf06s.wasm",
        "hash": "sha256-ZRva8+3CVRhQmy5gK/LP2hhotmKpNf+AO7z/JEP5SDU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 62544,
        "virtualPath": "System.IO.Hashing.wasm",
        "name": "System.IO.Hashing.bw4iwnem01.wasm",
        "hash": "sha256-tdpZA0hgO7mnZPpHMJp1Pelr6uXA38DXNBnbsB/7mUk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 24144,
        "virtualPath": "System.IO.IsolatedStorage.wasm",
        "name": "System.IO.IsolatedStorage.bny2mueko5.wasm",
        "hash": "sha256-GfbudspIQGG2Y14ly8YC0X+5PL6IYUToQgM5VinEBAk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 38480,
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.e7qvy44kzo.wasm",
        "hash": "sha256-ljfLmwZSuZXTXyb+PTfzG8VQKHdOhSSNKIQ9uzREn34=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 73296,
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.hilrnd9gva.wasm",
        "hash": "sha256-V/+hXgLmr9S4fR7jtWMJx2C9Pg4+h8UASOhSo5DnhMU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.IO.Pipes.AccessControl.wasm",
        "name": "System.IO.Pipes.AccessControl.xz86jqizbn.wasm",
        "hash": "sha256-8xGHisnjvJLdtmclx0q0nPCvlTYyUp4X/ZDCTNKZFD4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32336,
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.i3hacl9mz0.wasm",
        "hash": "sha256-8nqBj8v+iSLnn74V85duhl60Qd1aEMqv5/DMaz+husM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.UnmanagedMemoryStream.wasm",
        "name": "System.IO.UnmanagedMemoryStream.le3aun7buk.wasm",
        "hash": "sha256-vfnwcu3R0e1EqZjIlwva5dbyZRxwgZTdsbMgdKRxWTs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.wasm",
        "name": "System.IO.qa4f4zbmum.wasm",
        "hash": "sha256-guNKUFImgBNqbaIXFwCtWsOseHssTjLygKPTPaAzwk0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 503888,
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.cx8gjyzaw1.wasm",
        "hash": "sha256-0APSAwwTOCP9uD0DDneUTC/CcYDwJxX2zn8AZfn7dl8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 565328,
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.iry7col892.wasm",
        "hash": "sha256-QhgotLz8MBGAeDfkDYJbynBdGVc5QaSMXMmsn1vb4RQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 214608,
        "virtualPath": "System.Linq.Parallel.wasm",
        "name": "System.Linq.Parallel.xj22s6dai9.wasm",
        "hash": "sha256-k8Loy561el7R7RDkZ4R8TaHqqpL7M6hpphboD8pxXc0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 71248,
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.2bwj8uqwne.wasm",
        "hash": "sha256-TgoJWrKGXgUoj6/LZG1wjkvVovg9qaUS4f4j7W77170=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 202320,
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.d3snnzd0xk.wasm",
        "hash": "sha256-+aCnqIy4W9Rq3dWJxHl9KJiG/FwD23/I7mFihsvQFkA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 49232,
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.dqhwc115mp.wasm",
        "hash": "sha256-O16qXCmaIj/uyj7CeB1JszE3yslHqDdB5BlITgNN7es=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.lmd00mjhpj.wasm",
        "hash": "sha256-AzOwsgGmzuaOgcDIidufNSj2AkW2p8SkyC7rVLyiWPI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 293456,
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.94wzn62cg5.wasm",
        "hash": "sha256-WfwzxJACrQxBrkARA6N4W24VBMP1Ht4emoubN0WvuFg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.d82g0703c3.wasm",
        "hash": "sha256-s1SHozQ1D/KsqdoFPMWXyCK6IgAjZf7MDXYOZgoIwts=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 126032,
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.nleyqpc8wx.wasm",
        "hash": "sha256-lWN43BYDOU+WZCcvbH12d9gTyRP2e2rmAzEBZ5ZMmPI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.81o1vliwv4.wasm",
        "hash": "sha256-7ELxRhkAYf0Tc+IJDGfMsXwh+UFGe3i/52tL57F1z/o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.x9qr6049kr.wasm",
        "hash": "sha256-xQNKLhAjTQ1MUR4E9jbdB6w6Nm2CNv4LvWlEQ+2zh2o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.ormbrbw8qe.wasm",
        "hash": "sha256-BE/nqvhjkNdSz1+1CwlPE/AGx0Z8DyiDyV4oOvPZSc0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 97872,
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.twduqdswet.wasm",
        "hash": "sha256-E/ClwOoMmNuVW4izkVMM/5CaYg6eUcbLmA4nuZwI/FU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28752,
        "virtualPath": "System.Net.Quic.wasm",
        "name": "System.Net.Quic.3mb6giac3g.wasm",
        "hash": "sha256-S7hy5GA8puZZ8+Rqg+MVmkgpkCSPsNdS/5Cy+PY17dg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55376,
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.ax15xyyud5.wasm",
        "hash": "sha256-Aj4o0nLyQbbr8x1U44GYXqaF47C1XL2e7dxXUkXsrI8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 113744,
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.wrr9olg9js.wasm",
        "hash": "sha256-JD9eAW5851OOf8RIy03j0Y2sW669RGtni9srI8sQC50=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31312,
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.yonjq6mdyx.wasm",
        "hash": "sha256-Ti9dkHAt7X+eFdWMGBdnSh8UB064wmupfsPJ1COmkxw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Net.ServicePoint.wasm",
        "name": "System.Net.ServicePoint.jycx7mn60o.wasm",
        "hash": "sha256-JdHKIgzeE+K/kNhcLHgaz8HzcUfZ4f3WrN561HfhwIw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 64080,
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.tmszufjbw0.wasm",
        "hash": "sha256-SxrLlOYvoxu+ZEi7EcLcCdyW+RGkLGspp5TAOAmDlrE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 46672,
        "virtualPath": "System.Net.WebClient.wasm",
        "name": "System.Net.WebClient.4f2pd4qi2o.wasm",
        "hash": "sha256-gLUzPuK792p/944NgWKa53huEtR15QMNNiYoqC2BrDI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.m68leiq65p.wasm",
        "hash": "sha256-rpILu3u8qwl+M8l2LNz3BeiMhENgN4HRGbKajpEMaow=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Net.WebProxy.wasm",
        "name": "System.Net.WebProxy.81dp9h2cue.wasm",
        "hash": "sha256-PLusYlBQUxMtyxOK4TkKnfklCLWtzAEqOpZ0GFvfjVg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 41552,
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.oswsb2kyut.wasm",
        "hash": "sha256-+Heo02ZpH4ep9LXKttP4cUy5iCfns+0IYNbrMPWJrh8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 100432,
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.c1ig6ja90t.wasm",
        "hash": "sha256-UJG6Sl9pRNNxuhHJ/a9tVyn4GCDNav0DgzA/hVeJDmY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Net.wasm",
        "name": "System.Net.1njzbfns1d.wasm",
        "hash": "sha256-LUWBZdZaL1V/4UV3qagGYyWr4aRfwJxZGpsOez9JKpM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.gk2tipgisl.wasm",
        "hash": "sha256-QIgNM/lmhwhWeecZQyBfoZT1QL+5uPZGgd7XpOhIU0w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Numerics.wasm",
        "name": "System.Numerics.dd7nun3a5u.wasm",
        "hash": "sha256-Ec+uHyU6F2NXlM540kJCtkJ6fgQFV9E/CqnjLbyTLoc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 30800,
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.rna2qcapwy.wasm",
        "hash": "sha256-d4xOR3gjwBwGu31B6hmPES4S4zwKM+UPEGsNYSsp3UY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 848976,
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.uvcanw9b9s.wasm",
        "hash": "sha256-RlmZMSZUXubuhxdOsJzQ89lGIzgSllJ6bgZ36YDJNyo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 92240,
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.aie8twgvd5.wasm",
        "hash": "sha256-joeyaAauJW7Fxz/A2jdremO/FApb//ohJRInHnwDid8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 144464,
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.5wr4a20gmu.wasm",
        "hash": "sha256-ywfVjBNU1hONYtBywh7GOVEa2LM7kpfEYam7Ofsf0Jo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 3108944,
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.sgglnwvy5o.wasm",
        "hash": "sha256-nK1NwE0Q6LB+fLmPGlBW6eZZT4T8Hqpf+K4L1WBFZiU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27728,
        "virtualPath": "System.Reflection.DispatchProxy.wasm",
        "name": "System.Reflection.DispatchProxy.ntnw1n8ngt.wasm",
        "hash": "sha256-ZSLmPyYrqD/t3ZArnyJ5ZBJSytTbDbYoS71Bp4xJBb8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.gtsux6agr1.wasm",
        "hash": "sha256-ZCa9J7RvYMEzHuhqQs6yXvWJrhxfNMMF/GncnPLLFns=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.tcrsz53k0g.wasm",
        "hash": "sha256-gx+7geC6JWma6yCmJcXgOlhoJmq41xjx111ichQjqZg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 123984,
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.p0whs4g27t.wasm",
        "hash": "sha256-p5eSKLeXAOvW1B+AoXZJLw4lX7tXxp1ZPyCfrNfBsbc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Extensions.wasm",
        "name": "System.Reflection.Extensions.i9f325v1lx.wasm",
        "hash": "sha256-BhZVMQqQt65WOVtSAlFlA/AskH0cGPPVRgI5nbTK0Jk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 493648,
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.wx1p54ftbj.wasm",
        "hash": "sha256-FLtSGYUKrjJ9Gd4zhUiDUNWs4y42ainErj8W+SIXQPE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.n6woaonw2a.wasm",
        "hash": "sha256-ES2ihrGiM/WkpEicgFKCV+1BI/iD6hRzXKfCE2tc74E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13904,
        "virtualPath": "System.Reflection.TypeExtensions.wasm",
        "name": "System.Reflection.TypeExtensions.i6rgeyoqn7.wasm",
        "hash": "sha256-moN7BD0qt3cUWFG/AonwZ8BuRJo6x1p0DEMMfymRqZk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Reflection.wasm",
        "name": "System.Reflection.fmrr23h5ov.wasm",
        "hash": "sha256-ab0NNGiSVw6GSOWUXMjb2OGx2Xg26A1fY0YrMtkGeWo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Resources.Reader.wasm",
        "name": "System.Resources.Reader.ggv30cic4e.wasm",
        "hash": "sha256-AJIoJYTwYJFiV69x9QppHnYRuhu7ZXoj3dtPTpNy+A8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Resources.ResourceManager.wasm",
        "name": "System.Resources.ResourceManager.euz5kxxs7t.wasm",
        "hash": "sha256-tgyvtSyPdBd6xSQ1tAdrDILzv6QCJS0K/Pm4IDiuXg8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "System.Resources.Writer.wasm",
        "name": "System.Resources.Writer.azblqegaqg.wasm",
        "hash": "sha256-5gHIo9Cu6yZOg56UuCO2jm0WCj25mCrsVS3Ktekhbc8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.wasm",
        "name": "System.Runtime.CompilerServices.Unsafe.kthkm43lkd.wasm",
        "hash": "sha256-OG1NhjwilcMHziFlltbKCyumRc2kgn0ws8dzr2ZO1qM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Runtime.CompilerServices.VisualC.wasm",
        "name": "System.Runtime.CompilerServices.VisualC.mz8dduktx2.wasm",
        "hash": "sha256-PqyGIJazEA2dIqqEb/vDjRsZTO626UGp7yz90psjU6U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Runtime.Extensions.wasm",
        "name": "System.Runtime.Extensions.ualwwhqwv3.wasm",
        "hash": "sha256-Kij1B+pTo1vCcH0P4yL9UYrn4A8O/58D19jRXYXHZR0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Handles.wasm",
        "name": "System.Runtime.Handles.38i01fg7bz.wasm",
        "hash": "sha256-vaaqqgk7VcODRbPm2KcPLdos8F01wDD0JQr6DDZAX7A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.7kbcvwhm4z.wasm",
        "hash": "sha256-eavuv5yMIBGYNF8Lip4PMWf4DyFSBBA1VzLGtdFLlls=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53840,
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.c4jlkeyqnd.wasm",
        "hash": "sha256-9H89RBXWGVLgIA7UPTXEeeBkU9FP5VRNVxa2sFRCo6w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "System.Runtime.Intrinsics.wasm",
        "name": "System.Runtime.Intrinsics.hlwvkic8e7.wasm",
        "hash": "sha256-O21oxFRdpJekZGFa2HaPNZI0ElQptA5Ysp4VcOPtFQ0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.27exibkrgt.wasm",
        "hash": "sha256-HiTcHyf294oF4BozXxeOluzxcKNTPrw7ZTe/wNgxv5o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 180304,
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.v6dwsey30j.wasm",
        "hash": "sha256-OYF/VaUarxW7UguHMMp1lkjrbTGcV5w0+jvmW//n7FQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 126032,
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.9hkx52nshp.wasm",
        "hash": "sha256-Ez2k+UhkvgiPJUFo5tS1BBW1LdoLRtU3XCVhacBZzp0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Serialization.Json.wasm",
        "name": "System.Runtime.Serialization.Json.ywlp2r4c06.wasm",
        "hash": "sha256-zvZLrTAMk1fmEQN3QrT4To+AFewCt03NWHp1ucFAUiI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.8se5y3xzf9.wasm",
        "hash": "sha256-GPghiDdZiksgSG8mH6k0zjgLnNsEFJqOzm/VDoLHZn4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Runtime.Serialization.Xml.wasm",
        "name": "System.Runtime.Serialization.Xml.uyurrhstd7.wasm",
        "hash": "sha256-eku3FqR2ZCfqbynPmyGm4ziju1/hS7fEoDFwG2fqLMM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Runtime.Serialization.wasm",
        "name": "System.Runtime.Serialization.zkduv6wwqh.wasm",
        "hash": "sha256-Q/eH1KTucVR0/qW8vIM0OzDQjZucjSKOr24PFjMIGQ8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 35408,
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.pmhoq81v61.wasm",
        "hash": "sha256-v0bMThxDyPHHjzhye3uMS57/M4by7ouJGJyDDx2q4l8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 47184,
        "virtualPath": "System.Security.AccessControl.wasm",
        "name": "System.Security.AccessControl.5v8o4w6d0b.wasm",
        "hash": "sha256-Hxn00iW8PZyLqrSKgBX4aa+DzKThhhlNSulqfZRiDCY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 44112,
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.ygw0vaa1uy.wasm",
        "hash": "sha256-npRfbpKxM3zatekKnADn8jU1KhjAUMa59L7SwPv5hLA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.6ztxq2m8sa.wasm",
        "hash": "sha256-AhhZGM7lFooromVP5zlg22n7UPTSj3a3SmxnflogCcY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Security.Cryptography.Cng.wasm",
        "name": "System.Security.Cryptography.Cng.b13k40ukq5.wasm",
        "hash": "sha256-X7ADZsF4zMR6pN9vd6Z4b4raN+N4YkoKEwkwVHT3htQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Security.Cryptography.Csp.wasm",
        "name": "System.Security.Cryptography.Csp.5mobznv6q2.wasm",
        "hash": "sha256-o39nPruXu1zQl+bj9fBusFcUaJl9g8zCe0JbBPdvTE0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Encoding.wasm",
        "name": "System.Security.Cryptography.Encoding.mxcf6adsil.wasm",
        "hash": "sha256-Ou0npD4m23k7JEm4O1u3QXuezGfkXBVKAiLuYfF/bqw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.OpenSsl.wasm",
        "name": "System.Security.Cryptography.OpenSsl.os994ackh5.wasm",
        "hash": "sha256-KLqh56npJ0vWV1uMQs7fFgU5m/VC3YkO5N1XJ/SqRMk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Primitives.wasm",
        "name": "System.Security.Cryptography.Primitives.xifgx8t9mt.wasm",
        "hash": "sha256-Z1wiqmIcidKwuyoIgvXkSC7tInrDvjZJ19qX2P+l6kY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Security.Cryptography.X509Certificates.wasm",
        "name": "System.Security.Cryptography.X509Certificates.20uh6a73zg.wasm",
        "hash": "sha256-3u/XOpsUrbrY13S/vzIoAG9/rbmRTwF35dcfp3p6RKM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 714320,
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.lvhy2cspnh.wasm",
        "hash": "sha256-/35PDz9QN6D4Wa5miJevAt545YlBjsc7DtzskW+DcOE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27216,
        "virtualPath": "System.Security.Principal.Windows.wasm",
        "name": "System.Security.Principal.Windows.rmgatu1xuy.wasm",
        "hash": "sha256-Tcj2R55OESOCgsSxJlvqeh10crBPDcZXy/kEGAcgvtw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Principal.wasm",
        "name": "System.Security.Principal.5v19aj5i0y.wasm",
        "hash": "sha256-T0irczwXxc7h7VnuJ3MKIBOWj5iiDumJds+sH15rUzM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.SecureString.wasm",
        "name": "System.Security.SecureString.kwr7xu7blg.wasm",
        "hash": "sha256-/E3ihFqUSwXIMOrCuIVzzMM+mINYpdGTrMzm+6NYQSE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7760,
        "virtualPath": "System.Security.wasm",
        "name": "System.Security.4771z98o2f.wasm",
        "hash": "sha256-sCG+XUusv38MCuaGwbtVKXiSvruGpT7bQHPLJhLijKI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.ServiceModel.Web.wasm",
        "name": "System.ServiceModel.Web.i1sihm6hiu.wasm",
        "hash": "sha256-dscRYK38ZMYCxs66N9/mVK0Kc+HogdLvZ5jQwnyis5k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ServiceProcess.wasm",
        "name": "System.ServiceProcess.m50tzmnd5r.wasm",
        "hash": "sha256-9o57RyXp90mvfVeJshClUtFp78p7p61kSfhXZPAvn6s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 731728,
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.o8lqoq44o0.wasm",
        "hash": "sha256-CO6b9dq3X+MmRDIRYnu8Bxvu+B1I1+iQmAdKeZd8nrY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.sj108fpfag.wasm",
        "hash": "sha256-KAQbKpFOZnGySDVnKQnYk4MnlAsPmN4YCTuApzAoPBU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Text.Encoding.wasm",
        "name": "System.Text.Encoding.hso4hbyo0r.wasm",
        "hash": "sha256-gTM+v0DYCwYo9dzHuuPtq22Ces5eydhLOICjcVpfCQo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55888,
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.41ylbn2542.wasm",
        "hash": "sha256-iKZf7j7Q4KlNzNYCCcNAAzmW4lM1beZBS09RrNW0x1c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 726096,
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.wtq40l33uv.wasm",
        "hash": "sha256-LDvbY5wHdkrtUIUk4AsrhT0AgAN/dFvKCeASrH/uu70=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 383568,
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.23fvl3n4ai.wasm",
        "hash": "sha256-4hAK43w8m3qpWNJjYJNNZuBcC/Up3RFT+NmrXPU5X0U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.Threading.AccessControl.wasm",
        "name": "System.Threading.AccessControl.xncotm5384.wasm",
        "hash": "sha256-40TPiegQlPG6hBM7xyVGMHfhgU4EB/Cn0cJ1fE3uAfg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Overlapped.wasm",
        "name": "System.Threading.Overlapped.z5rfp63632.wasm",
        "hash": "sha256-R3jp8e8wq1pD0tIsrEchw8HAKs3UZGTI2MiCnnbTSdY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 175696,
        "virtualPath": "System.Threading.Tasks.Dataflow.wasm",
        "name": "System.Threading.Tasks.Dataflow.q2dmrkeefh.wasm",
        "hash": "sha256-shbGBXYqbKRSz39qk2tKxhlSgdWcsJYusYxrh3RCVVQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Tasks.Extensions.wasm",
        "name": "System.Threading.Tasks.Extensions.g79hulk17n.wasm",
        "hash": "sha256-JOXkG+aZ3GLzckruDhIBd/zlCA1b5RpjRFTy3Bbdsko=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 51280,
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.tg0zdvavt2.wasm",
        "hash": "sha256-46l6eSxWV6GApI6sObhaWHWGHn4W1IYgcnQQEqAjYDY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Threading.Tasks.wasm",
        "name": "System.Threading.Tasks.us229pscoz.wasm",
        "hash": "sha256-UhgpeGnncnOE3Us9GoEfFcQiZaSTkEA+P3ZULvuZZVY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.icmfzrt31s.wasm",
        "hash": "sha256-HgJ0eGxah13PP5xjTt1NTjkjE+clXHZyXM4Ajz7anZE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.Timer.wasm",
        "name": "System.Threading.Timer.yfdq1pwf96.wasm",
        "hash": "sha256-ctSgms8FugS/AbdmtxJjxTo890Vagn6gFjCO04nLCYQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 164432,
        "virtualPath": "System.Transactions.Local.wasm",
        "name": "System.Transactions.Local.kfnighs6d0.wasm",
        "hash": "sha256-4IS7QkOM9HOEH3mytMzNh2em/E3ehcK5RoRsNyebUHw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Transactions.wasm",
        "name": "System.Transactions.2s1hofrtod.wasm",
        "hash": "sha256-QsfSUzErITMePmn2FPSHyykvIO6obxQkg2aW3yTW9Mg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ValueTuple.wasm",
        "name": "System.ValueTuple.ml2nvwkhne.wasm",
        "hash": "sha256-6usNEyVPgvUCsgI2msYpCJdQ3Kolqhuu0SWHEtNQ6XI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19536,
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.l60rymehm7.wasm",
        "hash": "sha256-rdN7mBCxf5cBjLtBLgwRm18a/7QLyiDOahDi3XUKn/E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.Web.wasm",
        "name": "System.Web.5r19gn5tul.wasm",
        "hash": "sha256-Ic3PNaRI021D+56jouUryMq9w7nsfk0ecscdND+bzf8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Windows.wasm",
        "name": "System.Windows.12aicopjf8.wasm",
        "hash": "sha256-l8B5T39bC6Wht1B6HCCe0Yv9+59shKnHPzzw3xKX148=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.e2z8cn0ry4.wasm",
        "hash": "sha256-epT+y6qPY2XWa2MCtmS9tW/R4uASnCl8iYBaHXvPxkc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.83p5a11zdd.wasm",
        "hash": "sha256-vDOe0SxdwBToz0G3KfcL3P1fzJLIdW4rMdQDrT43fRw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Xml.Serialization.wasm",
        "name": "System.Xml.Serialization.8ghmxc32bv.wasm",
        "hash": "sha256-KN1hgi/3BOuIQTIrHaJccgfFlp7w5YsEfYPdo7lt63s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.ei3oktu8nx.wasm",
        "hash": "sha256-OtAoF9DbEkPfuI26iH0ldezEwcPhtpuoqck6vtybhIM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Xml.XPath.XDocument.wasm",
        "name": "System.Xml.XPath.XDocument.5grqy3gjc7.wasm",
        "hash": "sha256-i+R9IY8Cv9+Xy0xLQTvKfVQAyS1LlVMeeXVZEJi2RpE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XPath.wasm",
        "name": "System.Xml.XPath.wn48slpbpj.wasm",
        "hash": "sha256-ZNaiV/X6yW2/tl0XGIzeRBmBCX/YBuo9OCly/U35gTA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XmlDocument.wasm",
        "name": "System.Xml.XmlDocument.iherbag2na.wasm",
        "hash": "sha256-6qrrSp32WIef0TuAZVyj66nUBboFb1AvK+B2L5Id4wE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.o3ih8ieizy.wasm",
        "hash": "sha256-5GXH1t2f3BpRDr7wAU82VizAQTKZ7mAzO8rYGkWtppE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12368,
        "virtualPath": "System.Xml.wasm",
        "name": "System.Xml.t8vy8ni97a.wasm",
        "hash": "sha256-UwlH56qh+NyWyYZnsd4qgx36M41Yugg5B+PgaCoFKfo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 38992,
        "virtualPath": "System.wasm",
        "name": "System.we8mnostjr.wasm",
        "hash": "sha256-GKvORUL7T+80A2f7ORQECPaoY0EetMk4o75RfLGOoZU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "WindowsBase.wasm",
        "name": "WindowsBase.9n295hmmaz.wasm",
        "hash": "sha256-pV52Gn5OLxkRHtN3t5B0NkrvIgL9ac1eqEScCxrTk1s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 944720,
        "virtualPath": "ikvmc_asm-9.9.wasm",
        "name": "ikvmc_asm-9.9.00fj5ipdm9.wasm",
        "hash": "sha256-sE8JIDf/kLEeCmAnI+A8xSlhVzoixSW/vMm3ih6A/gs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55053392,
        "virtualPath": "ikvmc_fastutil-8.2.1.wasm",
        "name": "ikvmc_fastutil-8.2.1.iqsx3sfsrh.wasm",
        "hash": "sha256-Ri0xC3UY8e7ioehQ+jkIOlmMnHdBBvZ0zSIKs/R+T+w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 532560,
        "virtualPath": "ikvmc_gson-2.8.0.wasm",
        "name": "ikvmc_gson-2.8.0.1pkn1bcwwa.wasm",
        "hash": "sha256-e8prmeLVgMP/pL83f8L6tfeORx3U7pLlKA+M5KpQ/lY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6860880,
        "virtualPath": "ikvmc_guava-21.0.wasm",
        "name": "ikvmc_guava-21.0.lss4gy20gf.wasm",
        "hash": "sha256-O52Oo6TP3g3sHCXBDlzw5uq1SVSM69s+QnCIGCG0uGw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5972560,
        "virtualPath": "ikvmc_log4j-2.17.1.wasm",
        "name": "ikvmc_log4j-2.17.1.doa5jarwz2.wasm",
        "hash": "sha256-TdBuwhmHlj5Rdw/tvz6kxx+CD8MgqfhKLJ8/lcIj5ok=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 97120336,
        "virtualPath": "ikvmc_lwjgl3.wasm",
        "name": "ikvmc_lwjgl3.lxtc3t4asq.wasm",
        "hash": "sha256-iVlJ9RKkhQ4t/GHIT6cbGn9hEjO2yJzxcfM/xApkuw0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10223696,
        "virtualPath": "ikvmc_netty-4.1.25.wasm",
        "name": "ikvmc_netty-4.1.25.6bln13nsgg.wasm",
        "hash": "sha256-osjTfOzNqQEMAF3GiPtWdstqfH00n1TYdyiA90V+x3I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 48720,
        "virtualPath": "mscorlib.wasm",
        "name": "mscorlib.uzt9ewue3v.wasm",
        "hash": "sha256-Gq58WthvZbo0Xpd3HZu798+hpzxv/BMUSwl7I/8xeSE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90192,
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.hy905194vu.wasm",
        "hash": "sha256-aYtyUlRHUkgJ53fOFRx2XgLFAekCx+7ilJl3YcUSzlU=",
        "cache": "force-cache"
      }
    ]
  },
  "debugLevel": 0,
  "globalizationMode": "sharded",
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": true,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Diagnostics.StackTrace.IsLineNumberSupported": false,
        "System.Runtime.CompilerServices.RuntimeFeature.IsMultithreadingSupported": true
      }
    }
  }
}/*json-end*/);export{bo as default,po as dotnet,ho as exit};
