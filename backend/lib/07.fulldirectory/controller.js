import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import service from './service.js';

const logger = log(import.meta.filename);

export default {
  fulldirectory: async function (req, res) {
    try {
      const respuesta = await service.fulldirectory(req.headers.host);

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(
        req,
        res,
        constants.error.rest.fulldirectory + ' ' + constants.error.controlador
      );
    }
  },
};
