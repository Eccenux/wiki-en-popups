'use strict';

module.exports = {
	testEnvironment: 'jsdom',
	testEnvironmentOptions: {
		url: 'https://en.wikipedia.org/wiki/Main_Page',
	},
	// Provides the global variables mw and $.
	setupFilesAfterEnv: ['mock-mediawiki'],
	restoreMocks: true,
};
