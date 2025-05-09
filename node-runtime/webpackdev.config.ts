import webpack from 'webpack';
import pathDev from 'path';
import nodeExternalsDev from 'webpack-node-externals';
import copyFilesDev from 'copy-webpack-plugin';

module.exports = {
    entry: ["webpack/hot/poll?100", './index.ts'],
    target: "node",
    mode: "development",
    externals: [
        nodeExternalsDev({
            allowlist: ["webpack/hot/poll?100"]
        })
    ],
    resolve: {
        extensions: ['.ts', '.js']
    },
    module: {
        rules: [
            // all files with a `.ts` extension will be handled by `ts-loader`
            { test: /.tsx?$/, loader: 'ts-loader', exclude: /node_modules/}
        ]
    },
    plugins: [new webpack.HotModuleReplacementPlugin(), new copyFilesDev({ patterns: [{ from: '../react-app/dist', to: 'dist/build'}]})],
    output: {
        path: pathDev.resolve(__dirname, 'dist'),
        filename: 'index.js'
    },
};