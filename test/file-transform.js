const path = require('path')

/**
 * An image the components require, as webpack's url-loader hands it to them:
 * a URL. Here the file's name, so a test can tell which image was asked for.
 */
module.exports = {
  process: (src, filename) => ({
    code: `module.exports = ${JSON.stringify(path.basename(filename))}`,
  }),
}
