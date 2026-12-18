'use strict';

const { loadPopups, runGadget } = require( './helper.js' );

describe( 'main.js', () => {
	test( 'makes the pg object available globally', async () => {
		const { pg } = await loadPopups();
		expect( window.pg ).toBe( pg );
	} );

	test( 'does nothing if the gadget is already loaded', async () => {
		const { pg } = await loadPopups();
		runGadget();
		expect( window.pg ).toBe( pg );
	} );

	test( 'still loads if the page has an element with the ID "pg"', () => {
		const element = document.createElement( 'div' );
		window.pg = element;
		runGadget();
		expect( window.pg ).not.toBe( element );
		expect( window.pg ).toHaveProperty( 'wiki' );
	} );
} );
