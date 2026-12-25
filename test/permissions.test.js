const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { backendFiles, openWebModules, readJson } = require('./site');

const permissions = readJson('src/backend/permissions.json');
const callers = ['anonymous', 'siteMember', 'siteOwner'];

describe('backend permissions', () => {
    it('states who may call, as true or false, for every entry', () => {
        const entries = Object.values(permissions['web-methods']).flatMap(Object.values);
        assert.ok(entries.length > 0);
        for (const entry of entries) {
            assert.deepEqual(Object.keys(entry).sort(), callers);
            for (const caller of callers) assert.equal(typeof entry[caller].invoke, 'boolean');
        }
    });

    it('has the default entry Wix requires', () => {
        assert.ok(permissions['web-methods']['*']['*']);
    });

    it('names every web module in the repo', () => {
        assert.deepEqual(openWebModules(backendFiles(), permissions), []);
    });
});

describe('the web module check', () => {
    const rules = {
        'web-methods': {
            '*': { '*': {} },
            'backend/safe.jsw': { read: {} },
            'backend/empty.jsw': {},
        },
    };

    it('reports modules that are missing or have no functions listed', () => {
        assert.deepEqual(
            openWebModules(['safe.jsw', 'empty.jsw', 'forms/new.jsw'], rules),
            ['backend/empty.jsw', 'backend/forms/new.jsw']
        );
    });

    it('ignores files a browser cannot call', () => {
        assert.deepEqual(openWebModules(['data.js', 'README.md', 'permissions.json'], rules), []);
    });
});
