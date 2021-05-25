const webpack = require('webpack');

module.exports = {
  plugins: [
    new webpack.DefinePlugin({
      env: {
        BASE_URL: JSON.stringify(process.env.BASE_URL),
        API_VERSION: JSON.stringify(process.env.API_VERSION),
        API_URL: JSON.stringify(process.env.API_URL),
      },
    }),
    new webpack.IgnorePlugin(/^\.\/locale$/, /moment$/),
  ],
};
