'use strict';

const { loadPopups } = require( '../helper.js' );

describe( 'pageinfo.js', () => {
	const minute = 60 * 1000;
	const hour = 60 * minute;
	const day = 24 * hour;
	let popups;

	beforeAll( async () => {
		popups = await loadPopups();
	} );

	test( 'formatAge() uses units that suit the age', () => {
		expect( popups.formatAge( 1000 ) ).toBe( '1 second' );
		expect( popups.formatAge( 5 * minute + 2000 ) ).toBe( '5 minutes 2 seconds' );
		expect( popups.formatAge( 2 * hour + minute ) ).toBe( '2 hours 1 minute' );
		expect( popups.formatAge( 3 * day + 4 * hour ) ).toBe( '3 days 4 hours' );
		expect( popups.formatAge( 70 * day ) ).toBe( '10 weeks' );
	} );

	test( 'counts links, images and categories', () => {
		const wikitext = '[[Foo]] [[File:Example.png|thumb]] [[Category:One]] [[Category:Two]]';
		expect( popups.countLinks( wikitext ) ).toBe( 4 );
		expect( popups.countImages( wikitext ) ).toBe( 1 );
		expect( popups.countCategories( wikitext ) ).toBe( 2 );
	} );

	test( 'getPageInfo() summarizes a page', () => {
		const download = { owner: { article: new popups.Title( 'Foo' ) }, lastModified: new Date( Date.now() - 3 * day - hour ) };
		const info = popups.getPageInfo( 'Text about [[Foo]].\n{{stub}}', download );
		expect( info ).toBe( 'Stub, 28&nbsp;bytes, 1&nbsp;wikiLink, 0&nbsp;images, 0&nbsp;categories, 3&nbsp;days&nbsp;1&nbsp;hour&nbsp;old' );
		expect( popups.getPageInfo( '', download ) ).toBe( 'Empty page' );
	} );

	test( 'formatBytes() switches to kilobytes for larger pages', () => {
		expect( popups.formatBytes( 949 ) ).toBe( '949&nbsp;bytes' );
		expect( popups.formatBytes( 12345 ) ).toBe( '12.3kB' );
	} );
} );
