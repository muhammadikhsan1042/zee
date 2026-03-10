const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const {
  container: {
    ModuleFederationPlugin,
  },
  ProvidePlugin,
  DefinePlugin,
  SourceMapDevToolPlugin,
} = require("webpack");
const CopyPlugin = require("copy-webpack-plugin");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

const dotenv = require("dotenv");

const json = require("./package.json");
const remotes = require("./remotes.json");

exports.default = (env, argv) => {
  const envfile = dotenv.config({ path: `./.env.${env.target}` }).parsed;
  const production = argv.mode !== "development";

  return ({
    devtool: false,
    entry: path.join(__dirname, "src", "index"),
    output: {
      filename: !production
        ? "[name].bundle.js"
        : "[name].[contenthash].bundle.js",
      path: path.join(__dirname, "dist"),
      sourceMapFilename: "[name].js.map",
    },
    optimization: {
      runtimeChunk: "single",
      minimize: production,
      splitChunks: {
        chunks: "all",
        usedExports: false,
      },
    },
    resolve: {
      extensions: [".js", ".json", ".wasm", ".ts", ".tsx", ".jsx"],
      enforceExtension: false,
      fallback: {
        stream: require.resolve("stream-browserify"),
        buffer: require.resolve("buffer"),
      },
      plugins: [
        new TsconfigPathsPlugin({
          configFile: "tsconfig.json",
        }),
      ],
    },
    module: {
      rules: [
        {
          test: /\.?(js|jsx|ts|tsx)$/,
          exclude: /node_modules/,
          use: [
            {
              loader: "babel-loader",
              options: {
                plugins: [
                  !production && require.resolve('react-refresh/babel'),
                ].filter(Boolean),
              },
            },
          ],
        },
        {
          test: /\.css$/i,
          use: [
            "style-loader",
            {
              loader: "css-loader",
              options: {
                url: true,
                import: true,
                importLoaders: 1,
                modules: {
                  localIdentName: !production
                    ? "[local]"
                    : "[sha256:hash:base64:32]",
                },
              },
            },
            "postcss-loader",
          ],
        },
        {
          test: /\.svg$/,
          use: ["file-loader"],
        },
      ],
    },
    plugins: [
      new DefinePlugin({
        "process.env": JSON.stringify(envfile),
      }),
      !production && new ReactRefreshWebpackPlugin({
          overlay: false, 
      }),
      new HtmlWebpackPlugin({
        template: path.join(__dirname, "public", "index.html"),
        publicPath: "/",
        favicon: path.join(__dirname, "public", "assets", "images", "favicon.ico"),
        chunks: "all",
        minify: "auto",
      }),
      new CopyPlugin({
        patterns: [{
          from: path.join(__dirname, "public", "assets"),
          to: path.join(__dirname, "dist", "assets"),
        }],
      }),
      new ProvidePlugin({
        Buffer: ["buffer", "Buffer"],
      }),
      new ModuleFederationPlugin({
        name: json.name,
        remotes,
        shared: {
          react: {
            singleton: true,
            eager: true,
            requiredVersion: json.dependencies.react,
          },
        },
      }),
      new SourceMapDevToolPlugin({
        filename: "[file].map[query]",
      }),
    ],
    devServer: {
      port: 9099,
      compress: true,
      historyApiFallback: true,
      hot: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "*",
        "Access-Control-Allow-Headers": "*",
      },
      proxy: [
        {
          context: ["/api/v1"],
          target: envfile.API_HOST,
          secure: true,
        },
      ],
    },
  });
};
