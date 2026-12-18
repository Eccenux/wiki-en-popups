'use strict';

const { loadPopups, parseHTML } = require( './helper.js' );

describe( 'run.js', () => {
	beforeAll( async () => {
		await loadPopups();
	} );

	test( 'adds popups to links in content that is added after the page has loaded', () => {
		const content = parseHTML( '<div><a href="/wiki/Example">Example</a></div>' );
		mw.hook( 'wikipage.content' ).fire( $( content ) );
		expect( content.querySelector( 'a' ).hasPopup ).toBe( true );
	} );

	test( 'ignores the hook for the initial page load, but not later ones for the same element', () => {
		const content = parseHTML( '<div id="mw-content-text"><a href="/wiki/Example">Example</a></div>' );
		mw.hook( 'wikipage.content' ).fire( $( content ) );
		expect( content.querySelector( 'a' ).hasPopup ).toBeUndefined();
		mw.hook( 'wikipage.content' ).fire( $( content ) );
		expect( content.querySelector( 'a' ).hasPopup ).toBe( true );
	} );

	test( 'adds popups to links in the notifications flyout', () => {
		const overlay = parseHTML( '<div><div class="mw-echo-state"><a href="/wiki/Example">Example</a></div></div>' );
		mw.hook( 'ext.echo.overlay.beforeShowingOverlay' ).fire( $( overlay ) );
		expect( overlay.querySelector( 'a' ).hasPopup ).toBe( true );
	} );
} );
