import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import service from './service.js';

const logger = log(import.meta.filename);

const getHost = function (host) {
  return host.split(':')[0].match(/([^.]+\.[^.]+)$/)[1];
};

export default {
  collection: async function (req, res) {
    try {
      const respuesta = await service.collection({ host: getHost(req.headers.host) });

      if (typeof respuesta === 'string') {
        logger.error(respuesta);
        response.APIError(req, res, respuesta);
        return;
      }

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(
        req,
        res,
        constants.error.rest.collection + ' ' + constants.error.controlador
      );
    }
  },
};
