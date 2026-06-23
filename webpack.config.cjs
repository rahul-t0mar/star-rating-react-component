const path = require("path");

module.exports = {
  entry: "./src/index.js",

  mode: "production",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "main.js",
    library: {
      type: "module",
    },
  },

  experiments: {
    outputModule: true,
  },

  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env", "@babel/preset-react"],
          },
        },
      },
    ],
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },
};
