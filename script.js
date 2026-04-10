let currentShell = "bash";

const dropdown = document.querySelector(".dropdown");
const selected = document.getElementById("selectedShell");
const options = document.getElementById("dropdownOptions");

selected.addEventListener("click", () => {
    dropdown.classList.toggle("open");
});

options.querySelectorAll("div").forEach(option => {
    option.addEventListener("click", () => {
        currentShell = option.dataset.value;
        selected.textContent = currentShell;
        dropdown.classList.remove("open");

        generate(); // 🔥 regenerate commands instantly
    });
});

// close when clicking outside
document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("open");
    }
});

// Given a name and whether it's a directory, return the appropriate commands for the current shell.
function getCommands(name, isDir) {
    if (currentShell === "bash") {
        return isDir
            ? [`mkdir ${name}`, `cd ${name}`]
            : [`touch ${name}`];
    }

    if (currentShell === "cmd") {
        return isDir
            ? [`mkdir ${name}`, `cd ${name}`]
            : [`type nul > ${name}`];
    }

    if (currentShell === "powershell") {
        return isDir
            ? [`New-Item -ItemType Directory ${name}`, `cd ${name}`]
            : [`New-Item ${name} -ItemType File`];
    }
}

function generate() {
    const input = document.getElementById("treeInput").value;
    const output = document.getElementById("output");
    const lineCount = document.getElementById("lineCount");

    const lines = input.split("\n");
    const commands = [];

    // Stack of { name, depth } to track where we are
    let dirStack = [];

    // Parse depth: count leading tree-chars before the actual name.
    // Each level is represented by "│   " (4 chars) or "    " (4 chars).
    // We strip comments first, then measure the column position of the
    // first non-tree character.
    function parseLine(raw) {
        // Strip inline comments
        const noComment = raw.split("#")[0];

        // The name starts after all tree-drawing characters
        // Tree chars: │ ├ └ ─ and spaces used for indentation
        const match = noComment.match(/^([\s│├└─]*)(.*)/);
        if (!match) return null;

        const prefix = match[1];
        const name = match[2].trim();
        if (!name) return null;

        // Depth = number of "levels" in the prefix.
        // Each level is 4 characters wide (│   / ├── / └── / spaces).
        // We count occurrences of the 4-char indent unit.
        const depth = Math.round(prefix.replace(/[├└]──\s*/g, "    ")
            .replace(/│/g, " ")
            .length / 4);

        const isDir = name.endsWith("/");
        const cleanName = isDir ? name.slice(0, -1).trim() : name;

        return { depth, name: cleanName, isDir };
    }

    for (const raw of lines) {
        const parsed = parseLine(raw);
        if (!parsed) continue;

        const { depth, name, isDir } = parsed;

        // Pop stack back to the parent level of this entry.
        // This entry lives at `depth`, so its parent is at `depth - 1`.
        // We need to cd back out of any directories deeper than depth-1.
        while (dirStack.length > 0 && dirStack[dirStack.length - 1].depth >= depth) {
            dirStack.pop();
            commands.push("cd ..");
        }

        if (isDir) {
            const cmds = getCommands(name, true);
            commands.push(...cmds);
            dirStack.push({ name, depth });
        } else {
            const cmds = getCommands(name, false);
            commands.push(...cmds);
        }
    }

    // Return all the way to root
    while (dirStack.length > 0) {
        dirStack.pop();
        commands.push("cd ..");
        commands.push("");
    }

    const result = commands.join("\n");
    output.textContent = result || "";
    output.classList.toggle("empty", !result);
    lineCount.textContent = result
        ? `${commands.length} command${commands.length !== 1 ? "s" : ""}`
        : "";
}

function copyOutput() {
    const text = document.getElementById("output").textContent;
    if (!text) return;
    const btn = document.getElementById("copyBtn");

    navigator.clipboard.writeText(text).then(() => {
        btn.classList.add("copied");
        btn.innerHTML = `
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
                Copied
            `;
        setTimeout(() => {
            btn.classList.remove("copied");
            btn.innerHTML = `
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                    Copy
                `;
        }, 2000);
    });
}