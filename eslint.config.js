'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
const rootDirs = {
	src: [ 'src/**' ]
};

module.exports = defineConfig( [
	globalIgnores( [
		// Not valid JavaScript on their own. main.js opens a function that run.js closes, and scripts/build.js joins them.
		'src/main.js',
		'src/run.js',

		// Contains secrets, and isn't in git
		'scripts/credentials.json'
	] ),

	// scripts, tests, jest.config.js, etc.
	{
		ignores: rootDirs.src,
		extends: [ wikimedia( 'server' ) ],
		rules: {
			// TODO: These rules have existing failures. Fix the failures in a future patch, then remove these.
			'array-bracket-spacing': 'off',
			'comma-dangle': 'off',
			'computed-property-spacing': 'off',
			'max-len': 'off',
			'n/no-unsupported-features/node-builtins': 'off',
			'no-eval': 'off',
			'no-undef': 'off',
			'security/detect-non-literal-fs-filename': 'off',
			'security/detect-non-literal-regexp': 'off',
			'space-in-parens': 'off',
			'template-curly-spacing': 'off'
		}
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.src,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		linterOptions: {
			// Some eslint-disable comments are unused while the rules below are off.
			reportUnusedDisableDirectives: 'off'
		},
		rules: {
			// TODO: These rules have existing failures. Fix the failures in a future patch, then remove these.
			'array-bracket-spacing': 'off',
			'block-scoped-var': 'off',
			'brace-style': 'off',
			camelcase: 'off',
			'comma-dangle': 'off',
			'computed-property-spacing': 'off',
			eqeqeq: 'off',
			indent: 'off',
			'jsdoc/check-param-names': 'off',
			'jsdoc/check-tag-names': 'off',
			'jsdoc/check-types': 'off',
			'jsdoc/multiline-blocks': 'off',
			'jsdoc/no-undefined-types': 'off',
			'jsdoc/require-param': 'off',
			'jsdoc/require-param-type': 'off',
			'jsdoc/require-returns': 'off',
			'jsdoc/require-returns-type': 'off',
			'jsdoc/tag-lines': 'off',
			'keyword-spacing': 'off',
			'max-len': 'off',
			'mediawiki/msg-doc': 'off',
			'new-cap': 'off',
			'no-alert': 'off',
			'no-extend-native': 'off',
			'no-jquery/no-done-fail': 'off',
			'no-jquery/no-each-util': 'off',
			'no-jquery/no-global-selector': 'off',
			'no-jquery/no-in-array': 'off',
			'no-jquery/no-sizzle': 'off',
			'no-multiple-empty-lines': 'off',
			'no-new': 'off',
			'no-redeclare': 'off',
			'no-script-url': 'off',
			'no-shadow': 'off',
			'no-tabs': 'off',
			'no-undef': 'off',
			'no-unreachable-loop': 'off',
			'no-unused-vars': 'off',
			'no-use-before-define': 'off',
			'no-useless-call': 'off',
			'no-var': 'off',
			'prefer-const': 'off',
			'prefer-regex-literals': 'off',
			semi: 'off',
			'space-in-parens': 'off',
			'spaced-comment': 'off',
			'unicorn/prefer-includes': 'off',
			'unicorn/prefer-string-slice': 'off'
		}
	}
] );
