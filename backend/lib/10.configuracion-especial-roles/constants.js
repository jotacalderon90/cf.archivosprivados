'use strict';

const constants = require('../constants');

const _constants = structuredClone(constants);

_constants.error.rest.collection = 'Error al obtener lista de roles';

module.exports = _constants;
