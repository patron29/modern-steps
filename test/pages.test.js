const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { loadPage, pageFiles } = require('./site');

describe('page files', () => {
    it('includes the master page', () => {
        assert.ok(pageFiles().includes('masterPage.js'));
    });

    // Wix matches a file to its page by the id before `.js`.
    it('keeps the Wix page id in every name, each used once', () => {
        const ids = pageFiles()
            .filter((name) => name !== 'masterPage.js')
            .map((name) => {
                const match = name.match(/^.+\.([a-z0-9]{5})\.js$/);
                assert.ok(match, `${name} has no page id`);
                return match[1];
            });
        assert.equal(new Set(ids).size, ids.length);
    });
});

describe('page code', () => {
    for (const file of pageFiles()) {
        it(`${file} waits for the page, then starts without errors`, () => {
            const page = loadPage(file);
            assert.equal(page.ready.length, 1, 'registers one onReady handler');
            assert.deepEqual(page.selected, [], 'touches no element before the page is ready');
            assert.doesNotThrow(() => page.start());
        });
    }
});
