'use strict';

const constants = require('../constants');

const _constants = structuredClone(constants);

_constants.error.rest.fulldirectory = 'Error al obtener directorio completo';

module.exports = _constants;
