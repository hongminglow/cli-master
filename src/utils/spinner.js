const ora = require('ora');

function spinner(text) {
  return ora({
    text,
    spinner: 'dots',
    color: 'cyan'
  }).start();
}

module.exports = { spinner };