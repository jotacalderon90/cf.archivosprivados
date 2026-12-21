import log from 'cl.jotacalderon.cf.framework/lib/log.js';

import constants from './constants.js';
import repository from './repository.js';

const logger = log(import.meta.filename);

export default {
  collection: async function (input) {
    try {
      return await repository.collection({ host: input.host });
    } catch (error) {
      logger.error(error);
      throw new Error(
        error instanceof Error
          ? error.message
          : constants.error.rest.collection + ' ' + constants.error.servicio
      );
    }
  },
};
