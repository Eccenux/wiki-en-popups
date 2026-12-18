'use strict';

const { FakeXHR, loadPopups, parseHTML } = require( '../helper.js' );

describe( 'images.js', () => {
	let popups, pg;

	beforeAll( async () => {
		popups = await loadPopups();
		pg = popups.pg;
	} );

	test( 'finds the first image in wikitext', () => {
		expect( popups.getValidImageFromWikiText( 'Text [[Image:example one.png|thumb|Caption]] [[File:Two.png]]' ) ).toBe( 'File:Example one.png' );
		expect( popups.getValidImageFromWikiText( '{{Infobox\n| image = Example.jpg\n| name = Foo\n}}' ) ).toBe( 'File:Example.jpg' );
		expect( popups.getValidImageFromWikiText( 'No images here' ) ).toBeNull();
	} );

	test( 'ignores images that are commented out', () => {
		expect( popups.getValidImageFromWikiText( '<!-- [[File:One.png]] --> [[File:Two.png]]' ) ).toBe( 'File:Two.png' );
	} );

	test( 'downloads the image information and shows the thumbnail', () => {
		FakeXHR.requests = [];
		const element = parseHTML( '<div>' + popups.imageHTML( null, 1 ) + '</div>' );
		document.body.appendChild( element );
		pg.current.article = new popups.Title( 'Foo' );
		popups.loadImage( new popups.Title( 'File:Example.png' ), { idNumber: 1, visible: true, pending: 0 } );
		expect( FakeXHR.requests[ 0 ].url ).toContain( 'titles=File:Example.png' );
		FakeXHR.requests[ 0 ].respond( { query: { pages: [ { imageinfo: [ { thumburl: 'https://example.org/thumb.png', descriptionurl: 'https://example.org/File:Example.png' } ] } ] } } );
		const image = element.querySelector( 'img' );
		expect( image.src ).toBe( 'https://example.org/thumb.png' );
		expect( image.width ).toBe( 60 );
		expect( image.style.display ).toBe( 'inline' );
		expect( element.querySelector( 'a' ).href ).toBe( 'https://example.org/File:Example.png' );
	} );
} );
