#!/usr/bin/env node
'use strict';

// Adapted from https://github.com/wikimedia-gadgets/shortdesc-helper/blob/master/scripts/dev-server.js

const http = require( 'http' );
const fs = require( 'fs' );
const path = require( 'path' );
const { buildPopups } = require( './build.js' );

// Chosen to not conflict with the dev servers of other gadgets, such as Twinkle and shortdesc-helper (5500), AFCH (4444), and XFDcloser (8125).
const PORT = Number( process.env.PORT ) || 5510;
const BASE_URL = `http://localhost:${ PORT }`;
const CSS_FILE = path.join( __dirname, '..', 'src', 'navpop.css' );

// These functions run on every request, so that edits show up when the wiki page is refreshed.
const SERVED_FILES = {
	'/popups.js': {
		read: buildPopups,
		type: 'text/javascript; charset=utf-8'
	},
	'/navpop.css': {
		read: () => fs.readFileSync( CSS_FILE, 'utf8' ),
		type: 'text/css; charset=utf-8'
	}
};

// Keep in sync with the Navigation_popups line of https://en.wikipedia.org/wiki/MediaWiki:Gadgets-definition
const DEPENDENCIES = [
	'mediawiki.api',
	'mediawiki.user',
	'mediawiki.util',
	'user.options',
	'mediawiki.jqueryMsg'
];

// Loads everything the gadget needs, so that common.js only needs one line.
const LOADER = `mw.loader.using(${ JSON.stringify( DEPENDENCIES ) }).then(() => {
	mw.loader.load(${ JSON.stringify( `${ BASE_URL }/navpop.css` ) }, 'text/css');
	mw.loader.load(${ JSON.stringify( `${ BASE_URL }/popups.js` ) });
});
`;

const server = http.createServer( ( req, res ) => {
	const urlPath = req.url.split( '?' )[ 0 ];

	// CORS + Private Network Access headers so Wikipedia pages can load localhost scripts
	res.setHeader( 'Access-Control-Allow-Origin', '*' );
	res.setHeader( 'Access-Control-Allow-Private-Network', 'true' );
	res.setHeader( 'Cache-Control', 'no-store' );

	if ( req.method === 'OPTIONS' ) {
		res.writeHead( 204 );
		res.end();
		return;
	}

	if ( urlPath === '/' ) {
		res.writeHead( 200, { 'Content-Type': 'text/javascript; charset=utf-8' } );
		res.end( LOADER );
		return;
	}

	const entry = SERVED_FILES[ urlPath ];
	if ( !entry ) {
		res.writeHead( 404, { 'Content-Type': 'text/plain; charset=utf-8' } );
		res.end( `Not found. Available endpoints:\n/\n${ Object.keys( SERVED_FILES ).join( '\n' ) }\n` );
		return;
	}

	let content;
	try {
		content = entry.read();
	} catch ( err ) {
		res.writeHead( 500, { 'Content-Type': 'text/plain; charset=utf-8' } );
		res.end( `Error reading file: ${ err.message }\n` );
		return;
	}
	res.writeHead( 200, { 'Content-Type': entry.type } );
	res.end( content );
} );

// Don't start listening when this file is loaded by Jest tests.
if ( require.main === module ) {
	server.listen( PORT, '127.0.0.1', () => {
		console.log( `Popups dev server listening at ${ BASE_URL }` );
		console.log( '\nTurn off the Popups gadget in your test.wikipedia.org preferences, then add this to your common.js:' );
		console.log( `\n\tmw.loader.load('${ BASE_URL }'); // popups dev\n` );
		console.log( 'Refresh the wiki page to pick up edits to the files in src/. Press Ctrl+C to stop.' );
	} );
}

module.exports = { server };
