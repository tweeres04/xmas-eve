const htmlWebpackPlugin = require('html-webpack-plugin');
const copyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
	mode: 'production',
	output: { filename: '[hash].js' },
	plugins: [
		new htmlWebpackPlugin({
			template: 'src/index.html'
		}),
		new copyWebpackPlugin({
			patterns: [{ from: 'src/static' }]
		})
	]
};
