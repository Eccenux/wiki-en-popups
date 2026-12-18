'use strict';

const { FakeXHR, loadPopups, parseHTML } = require( '../helper.js' );

describe( 'actions.js', () => {
	let popups, pg;

	beforeAll( async () => {
		popups = await loadPopups();
		pg = popups.pg;
	} );

	afterEach( () => {
		jest.useRealTimers();
	} );

	test( 'adds popups to a link and removes them again', () => {
		const link = parseHTML( '<a href="/wiki/Example">Example</a>' );
		popups.addTooltip( link );
		expect( link.hasPopup ).toBe( true );
		expect( link.onmouseover ).toBe( popups.mouseOverWikiLink );
		popups.removeTooltip( link );
		expect( link.hasPopup ).toBe( false );
		expect( link.onmouseover ).toBeNull();
	} );

	test( 'shows a popup and downloads a preview after hovering over a link', () => {
		jest.useFakeTimers();
		FakeXHR.requests = [];
		const link = parseHTML( '<a href="/wiki/Example_page" title="Example page">Example</a>' );
		popups.Navpopup.tracker.setPosition( 10, 10 );
		popups.mouseOverWikiLink2( link );
		expect( link.title ).toBe( '' );
		expect( link.navpopup.isVisible() ).toBe( false );
		expect( FakeXHR.requests ).toHaveLength( 0 );

		jest.advanceTimersByTime( 1000 );
		expect( link.navpopup.isVisible() ).toBe( true );
		expect( link.navpopup.mainDiv.textContent ).toContain( 'Example page' );
		expect( FakeXHR.requests ).toHaveLength( 1 );
		expect( FakeXHR.requests[ 0 ].url ).toContain( 'titles=Example_page' );
	} );

	test( 'anchorize() skips to the linked section', () => {
		const wikitext = 'Intro\n== First ==\nOne\n== Second [[link|one]] ==\nTwo';
		expect( popups.anchorize( wikitext, 'First' ) ).toBe( '== First ==\nOne\n== Second [[link|one]] ==\nTwo' );
		expect( popups.anchorize( wikitext, 'Second one' ) ).toBe( '== Second [[link|one]] ==\nTwo' );
		expect( popups.anchorize( wikitext, 'Missing' ) ).toBe( wikitext );
	} );

	test( 'can require a modifier key to be pressed, or to not be pressed', () => {
		const link = parseHTML( '<a href="/wiki/Example">Example</a>' );
		expect( popups.isCorrectModifier( link, { ctrlKey: false } ) ).toBe( true );
		pg.option.popupModifier = 'ctrl';
		expect( popups.isCorrectModifier( link, { ctrlKey: true } ) ).toBe( true );
		expect( popups.isCorrectModifier( link, { ctrlKey: false } ) ).toBe( false );
		pg.option.popupModifierAction = 'disable';
		expect( popups.isCorrectModifier( link, { ctrlKey: true } ) ).toBe( false );
		expect( popups.isCorrectModifier( link, { ctrlKey: false } ) ).toBe( true );
	} );
} );
