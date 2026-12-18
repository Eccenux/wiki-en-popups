'use strict';

const { loadPopups } = require( '../helper.js' );

describe( 'strings.js', () => {
	let popups;

	beforeAll( async () => {
		popups = await loadPopups();
	} );

	afterEach( () => {
		delete window.popupStrings;
	} );

	test( 'popupString() returns the English text, or the key if there is none', () => {
		expect( popups.popupString( 'spacebar' ) ).toBe( 'space' );
		expect( popups.popupString( 'not a real key' ) ).toBe( 'not a real key' );
	} );

	test( 'popupString() prefers translations from window.popupStrings', () => {
		window.popupStrings = { spacebar: 'Leertaste' };
		expect( popups.popupString( 'spacebar' ) ).toBe( 'Leertaste' );
		expect( popups.popupString( 'bytes' ) ).toBe( 'bytes' );
	} );

	test( 'tprintf() fills in placeholders', () => {
		expect( popups.tprintf( 'googleSearchHint', [ 'Example' ] ) ).toBe( 'Google for Example' );
		expect( popups.tprintf( 'googleSearchHint', 'Example' ) ).toBe( 'Google for Example' );
	} );
} );
