import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.convertitmdhtml = 'Error al convertir md a html';
_constants.error.rest.convertitcsvjson = 'Error al obtener csv a json';

export default _constants;
