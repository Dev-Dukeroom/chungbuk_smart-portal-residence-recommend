module.exports = {
	root: true,
	parserOptions: {
		parser: '@babel/eslint-parser',
	},
	env: {
		node: true,
		browser: true,
		'vue/setup-compiler-macros': true,
	},
	extends: [
		'eslint:recommended',
		'plugin:vue/vue3-recommended',
	],
	rules: {
		"vue/multi-word-component-names": "off",
		"no-mixed-spaces-and-tabs": 0,
		'no-unused-vars': 0,
	},
};
