import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.index = 'Error al generar pagina de inicio';
_constants.error.rest.configuration = 'Error al generar pagina de configuración';

export default _constants;
