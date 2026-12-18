'use strict';

// Makes sure that splitting up src/popups.js doesn't change the code that gets served and deployed.
// If you change the gadget's code on purpose, make the same change in tests/fixtures/popups.js.

const fs = require('fs');
const path = require('path');
const { server } = require('../scripts/dev-server.js');
const { main: deploy, CREDENTIALS_FILE } = require('../scripts/deploy.js');

const snapshot = fs.readFileSync(path.join(__dirname, 'fixtures', 'popups.js'), 'utf8');

describe('dev-server.js', () => {
	beforeAll(() => new Promise((resolve) => {
		// Port 0 picks any free port, so that the tests work while `npm start` is running.
		server.listen(0, '127.0.0.1', resolve);
	}));

	afterAll(() => new Promise((resolve) => {
		server.close(resolve);
	}));

	test('serves a popups.js that matches the snapshot', async () => {
		const response = await fetch(`http://127.0.0.1:${server.address().port}/popups.js`);
		expect(response.status).toBe(200);
		// Don't use response.text(), because it would hide an added byte order mark.
		const served = Buffer.from(await response.arrayBuffer()).toString('utf8');
		expect(served).toBe(snapshot);
	});
});

describe('deploy.js', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	test('deploys a popups.js that matches the snapshot', async () => {
		// Use fake credentials and a fake API, so that the test never reads a real token or edits a real wiki.
		const readFileSync = fs.readFileSync;
		jest.spyOn(fs, 'readFileSync').mockImplementation((file, ...args) => {
			if (file === CREDENTIALS_FILE) {
				return JSON.stringify({ site: 'https://wiki.invalid/w/api.php', accessToken: 'fake' });
			}
			return readFileSync(file, ...args);
		});
		const edits = [];
		jest.spyOn(global, 'fetch').mockImplementation(async (url, { body }) => {
			if (body.get('action') === 'edit') {
				edits.push({ title: body.get('title'), text: body.get('text') });
				return Response.json({ edit: { result: 'Success', newrevid: 1 } });
			}
			return Response.json({ query: { tokens: { csrftoken: 'fake+\\' } } });
		});
		jest.spyOn(console, 'log').mockImplementation(() => {});

		await deploy([]);

		const popupsEdits = edits.filter((edit) => edit.title === 'MediaWiki:Gadget-popups.js');
		expect(popupsEdits).toHaveLength(1);
		expect(popupsEdits[0].text).toBe(snapshot);
	});
});
