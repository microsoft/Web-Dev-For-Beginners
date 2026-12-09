const path = require('path');

// Bundles src/index.js into dist/main.js, which dist/index.html loads.
module.exports = {
	mode: 'production',
	entry: './src/index.js',
	output: {
		filename: 'main.js',
		path: path.resolve(__dirname, 'dist'),
	},
};
