'use strict';

const { loadPopups } = require( '../helper.js' );

describe( 'parensplit.js', () => {
	let nonGlobalRegex;

	beforeAll( async () => {
		( { nonGlobalRegex } = await loadPopups() );
	} );

	test( 'includes the text matched by capturing groups', () => {
		expect( 'abcbd'.parenSplit( /(b)/ ) ).toEqual( [ 'a', 'b', 'c', 'b', 'd' ] );
	} );

	test( 'leaves out the separators if there are no capturing groups', () => {
		expect( 'a, b, c'.parenSplit( /, / ) ).toEqual( [ 'a', 'b', 'c' ] );
	} );

	test( 'can remove the global flag from a regular expression', () => {
		const regex = nonGlobalRegex( /a\/b/gi );
		expect( regex.source ).toBe( 'a\\/b' );
		expect( regex.flags ).toBe( 'i' );
	} );
} );
