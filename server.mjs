import {spawn} from "node:child_process";
import fs from 'node:fs';
import path from "node:path";

const IGNORED_FILES = new Set(["node_modules", ".git", ".cache", "dist"]);
const DEBOUNCE_DELAY = 150;


const [entry, ...entryArgs] = process.argv.slice(2);

if(!entry) {
    console.error("Usage: node server.js <entry-file> [args...]");
    
}

const cwd = process.cwd();

let child = null;
let manuallyStopped = false;

function serverStart() {
    console.log(`[server.mjs] starting local server: node ${entry} ${entryArgs.join(" ")}`)
    
    child = spawn(process.execPath, [entry, ...entryArgs], {
        stdio: "inherit",
        env: process.env,
    });

    child.on("exit", (code, signal) => {
        if (!manuallyStopped) {
            console.log(`[server.mjs] local server stopped (code=${code ?? "null"}, signal=${signal ?? "none"})`);
        }
        child = null;
    });

}

function serverRestart() {
    if (child) {
        manuallyStopped = true;
        child.kill("SIGTERM");
        manuallyStopped = false;
    }
    serverStart();
}

//handle Ctrl+C interrupt
process.on("SIGINT", () => {
    if (child) child.kill("SIGINT");
    process.exit(0);
});

/**
 * @param {string} dir
 * @param {string[]} acc
 * @returns {string[]} 
 */
function scanDirectory(dir, acc = []) {
    for (const name of fs.readDirSync(dir)) {

        if (IGNORED_FILES.has(name)) continue;
        const file_path = path.join(dir,name);
        
        /** @type {fs.Stats} */
        let file_stats;

        try {
            file_stats = fs.statSync(full);
        } catch {
            continue;
        }

        if(file_stats.isDirectory()) {
            acc.push(full);
            scanDirectory(full, acc);
        }
    }

    return acc;
}

const pending = new Map();

/**@param {string} */
function scheduleRestart(triggerPath) {
    const existing = pending.get(triggerPath);
    if(existing) clearTimeout(existing);

    const timer = setTimeout(() => {
        pending.delete(triggerPath);
        const rel = path.relative(cwd, triggerPath);
        console.log(`[server.mjs] change detected: ${rel} - restarting`);
        serverRestart();
    }, DEBOUNCE_DELAY);

    pending.set(triggerPath, timer);
}

/**
 * @param {string} 
 * @param {string|null}
*/
function onEvent(_eventType, filename) {
    if (typeof filename === "string") {
        const dirName = path.dirname(filename);
        const base = path.basename(filename);
        if(IGNORED_FILES.has(base) || IGNORED_FILES.has(dirName.split(path.sep)[0])) return;
    }
    scheduleRestart(filename ?? "(unknown)");
}

let watchers = [];
function watchFiles() {

    //native recursive watching (sometimes works)
    try {
        watchers.push(fs.watch(cwd, {recursive: true}, onEvent));
        return;
    } catch {

    }

    for (const dir of [cwd, ...scanDirectory(cwd)]) {
        watchers.push(fs.watch(dir, onEvent));
    }
}

watchFiles();
serverStart();
console.log("[server.mjs] watching for changes… (Ctrl+C to stop)");
