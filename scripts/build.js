'use strict';

// Joins the files in src/ into the single popups.js file that gets served and deployed.

const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');

// The order matters. All of the files share one big function, which main.js opens and run.js closes, so those two must stay first and last.
const FILES = [
	'main.js',
	'actions.js',
	'domdrag.js',
	'structures.js',
	'autoedit.js',
	'downloader.js',
	'livepreview.js',
	'pageinfo.js',
	'titles.js',
	'getpage.js',
	'parensplit.js',
	'tools.js',
	'dab.js',
	'htmloutput.js',
	'mouseout.js',
	'previewmaker.js',
	'querypreview.js',
	'debug.js',
	'images.js',
	'namespaces.js',
	'selpop.js',
	'navpopup.js',
	'diff.js',
	'init.js',
	'navlinks.js',
	'shortcutkeys.js',
	'diffpreview.js',
	'links.js',
	'options.js',
	'strings.js',
	'run.js',
];

function buildPopups() {
	return FILES.map((file, i) => {
		const content = fs.readFileSync(path.join(SRC, file), 'utf8');
		// The very first and very last markers are outside of the big function, so they aren't indented.
		const startIndent = i === 0 ? '' : '\t';
		const endIndent = i === FILES.length - 1 ? '' : '\t';
		return `${startIndent}// STARTFILE: ${file}\n${content}${endIndent}// ENDFILE: ${file}\n`;
	}).join('\n');
}

module.exports = { buildPopups };
