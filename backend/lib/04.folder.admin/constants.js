import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.create = 'Error al crear carpeta';
_constants.error.rest.update = 'Error al actualizar carpeta';
_constants.error.rest.delete = 'Error al eliminar carpeta';

export default _constants;
