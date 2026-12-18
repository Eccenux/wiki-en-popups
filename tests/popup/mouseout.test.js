'use strict';

const { loadPopups } = require( '../helper.js' );

describe( 'mouseout.js', () => {
	let popups, navpopup, tracker;

	beforeAll( async () => {
		popups = await loadPopups();
		tracker = popups.Navpopup.tracker;
	} );

	beforeEach( () => {
		// jsdom doesn't do layout, so the popup is a single point at (100, 100).
		navpopup = new popups.Navpopup();
		navpopup.reposition( 100, 100, true );
		navpopup.unhide();
		tracker.dirty = false;
		popups.pg.option.popupHideDelay = 0.5;
	} );

	function moveMouse( x, y ) {
		tracker.x = x;
		tracker.y = y;
	}

	test( 'hides the popup once the mouse has been away from it for long enough', () => {
		const now = jest.spyOn( Date, 'now' ).mockReturnValue( 1000 );
		const hook = popups.posCheckerHook( navpopup );
		moveMouse( 500, 500 );
		expect( hook() ).toBe( false );
		now.mockReturnValue( 1400 );
		expect( hook() ).toBe( false );
		expect( navpopup.isVisible() ).toBe( true );
		now.mockReturnValue( 1600 );
		expect( hook() ).toBe( true );
		expect( navpopup.isVisible() ).toBe( false );
	} );

	test( 'keeps the popup open while the mouse is over it', () => {
		const now = jest.spyOn( Date, 'now' ).mockReturnValue( 1000 );
		const hook = popups.posCheckerHook( navpopup );
		moveMouse( 102, 102 );
		hook();
		now.mockReturnValue( 9000 );
		expect( hook() ).toBe( false );
		expect( navpopup.isVisible() ).toBe( true );
	} );

	test( 'hides the popup right away if there is no delay', () => {
		popups.pg.option.popupHideDelay = 0;
		moveMouse( 500, 500 );
		expect( popups.posCheckerHook( navpopup )() ).toBe( true );
		expect( navpopup.isVisible() ).toBe( false );
	} );

	test( 'cancels the popup if the mouse leaves the link before it is shown', () => {
		const link = document.createElement( 'a' );
		link.navpopup = new popups.Navpopup();
		popups.mouseOutWikiLink.call( link );
		link.navpopup.show();
		expect( link.navpopup.isVisible() ).toBe( false );
	} );
} );
