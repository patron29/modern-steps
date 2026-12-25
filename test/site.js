// Finds and loads the site's Velo code outside Wix, with a stand-in for the
// global `$w` that Wix gives every page.
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const pagesDir = path.join(root, 'src', 'pages');
const backendDir = path.join(root, 'src', 'backend');

const pageFiles = () => fs.readdirSync(pagesDir).filter((name) => name.endsWith('.js'));

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

// Runs a page's code and returns what it asked of Wix. Selecting an element
// is recorded and fails: a page that starts using elements needs its own test
// that says what those elements do.
function loadPage(file) {
    const ready = [];
    const selected = [];
    const $w = (selector) => {
        selected.push(selector);
        throw new Error(`${file} uses ${selector}: write a test for it`);
    };
    $w.onReady = (handler) => ready.push(handler);

    const before = global.$w;
    const full = path.join(pagesDir, file);
    global.$w = $w;
    try {
        delete require.cache[full];
        require(full);
        const start = () => {
            global.$w = $w;
            try {
                return ready.map((handler) => handler($w));
            } finally {
                global.$w = before;
            }
        };
        return { ready, selected, start };
    } finally {
        global.$w = before;
    }
}

// Web modules (.jsw) can be called from any visitor's browser. Returns those
// that permissions.json does not name, so they would get the open default.
function openWebModules(files, permissions) {
    const named = permissions['web-methods'];
    return files
        .filter((file) => file.endsWith('.jsw'))
        .map((file) => `backend/${file.split(path.sep).join('/')}`)
        .filter((key) => !Object.keys(named[key] || {}).length);
}

const backendFiles = () => fs.readdirSync(backendDir, { recursive: true }).map(String);

module.exports = { backendFiles, loadPage, openWebModules, pageFiles, readJson };
