'use strict';

const { loadPopups } = require( '../helper.js' );

describe( 'debug.js', () => {
	let setupDebugging;

	beforeAll( async () => {
		( { setupDebugging } = await loadPopups() );
	} );

	afterEach( () => {
		delete window.popupDebug;
	} );

	test( 'logs nothing by default', () => {
		const log = jest.spyOn( console, 'log' ).mockImplementation( () => {} );
		setupDebugging();
		window.log( 'message' );
		expect( log ).not.toHaveBeenCalled();
	} );

	test( 'logs to the console when window.popupDebug is set', () => {
		const log = jest.spyOn( console, 'log' ).mockImplementation( () => {} );
		const error = jest.spyOn( console, 'error' ).mockImplementation( () => {} );
		window.popupDebug = true;
		setupDebugging();
		window.log( 'message' );
		window.errlog( 'problem' );
		expect( log ).toHaveBeenCalledWith( 'message' );
		expect( error ).toHaveBeenCalledWith( 'problem' );
	} );
} );
