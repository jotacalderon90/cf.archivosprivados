import log from 'cl.jotacalderon.cf.framework/lib/log.js';

import mongodb from 'cl.jotacalderon.cf.framework/lib/mongodb.js';

import constants from './constants.js';

const logger = log(import.meta.filename);

export default {
  collection: async function (query) {
    try {
      const collection = await mongodb.find('roles', query, { projection: { _id: 1, nombre: 1 } });

      if (!Array.isArray(collection)) {
        throw new Error(collection);
      }

      return collection.map((r) => ({ ...r, id: r._id.toString() }));
    } catch (error) {
      logger.error(error);
      throw new Error(constants.error.rest.collection + ' ' + constants.error.repositorio);
    }
  },
};
