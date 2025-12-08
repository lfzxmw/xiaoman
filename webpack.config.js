import path from 'path'
import { VueLoaderPlugin } from 'vue-loader'
import HtmlWebpackPlugin from 'html-webpack-plugin'

export default {
  entry: './src/main.js',
  output: {
    path: path.resolve(process.cwd(), 'dist'),
    filename: 'bundle.js',
    clean: true,
  },
  resolve: {
    extensions: ['.js', '.vue', '.json'],
    alias: { '@': path.resolve(process.cwd(), 'src') },
    fullySpecified: false,
  },
  module: {
    rules: [
      { test: /\.vue$/, use: 'vue-loader' },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
      { test: /\.less$/, use: ['style-loader', 'css-loader', 'less-loader'] },
      { test: /\.(png|jpe?g|gif|svg)$/i, type: 'asset' },
    ],
  },
  plugins: [
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({ template: 'index.webpack.html' }),
  ],
  devServer: {
    port: 8083,
    hot: true,
    open: true,
    static: { directory: path.resolve(process.cwd(), 'public') },
    historyApiFallback: true,
  },
  mode: 'development',
}
