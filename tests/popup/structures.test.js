'use strict';

const { loadPopups, parseHTML } = require( '../helper.js' );

describe( 'structures.js', () => {
	let popups, pg;

	beforeAll( async () => {
		popups = await loadPopups();
		pg = popups.pg;
	} );

	function topLinks( structure, title ) {
		const x = { article: new popups.Title( title ), hint: '', params: {}, navpop: { idNumber: 1 } };
		return parseHTML( '<div>' + pg.structures[ structure ].popupTopLinks( x ) + '</div>' );
	}

	test( 'copyStructure() makes an independent copy', () => {
		popups.copyStructure( 'original', 'example' );
		expect( pg.structures.example ).toEqual( pg.structures.original );
		pg.structures.example.popupTitle = null;
		expect( pg.structures.original.popupTitle ).not.toBeNull();
	} );

	test( 'the short menus have fewer links than the full menus', () => {
		const menus = topLinks( 'menus', 'Example' );
		const shortMenus = topLinks( 'shortmenus', 'Example' );
		expect( menus.querySelector( '.popup_purge' ) ).not.toBeNull();
		expect( shortMenus.querySelector( '.popup_purge' ) ).toBeNull();
		expect( shortMenus.querySelector( '.popup_edit a' ).textContent ).toBe( 'edit' );
	} );

	test( 'only shows the user menu for user pages', () => {
		expect( topLinks( 'shortmenus', 'Example' ).querySelector( '.popup_contribs' ) ).toBeNull();
		const link = topLinks( 'shortmenus', 'User:Example' ).querySelector( '.popup_contribs a' );
		expect( link.href ).toBe( 'https://en.wikipedia.org/w/index.php?title=Special:Contributions&target=Example' );
	} );

	test( 'the fancy structures show the title in a larger font', () => {
		for ( const structure of [ 'fancy', 'fancy2' ] ) {
			const title = parseHTML( pg.structures[ structure ].popupTitle( { article: new popups.Title( 'Example' ), params: {} } ) );
			expect( title.tagName ).toBe( 'SPAN' );
			expect( title.style.fontSize ).toBe( 'medium' );
			expect( title.querySelector( '.popup_mainlink a' ).textContent ).toBe( 'Example' );
		}
	} );

	test( 'the lite structure only has a title and a preview', () => {
		expect( pg.structures.lite.popupLayout() ).toEqual( [ 'popupTitle', 'popupPreview' ] );
		expect( parseHTML( pg.structures.lite.popupTitle( { article: new popups.Title( 'Example' ) } ) ).textContent ).toBe( 'Example' );
	} );
} );
