const validateNpmName = require('validate-npm-package-name');

function validateProjectName(name) {
  const validation = validateNpmName(name);
  return validation.validForNewPackages;
}

module.exports = { validateProjectName };