import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

const logger = log(import.meta.filename);

export default {
  convertirmdhtml: async function (req, res) {
    try {
      const parseResult = validator.convertirmdhtml.safeParse(req.body);

      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.convertirmdhtml(parseResult.data);

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(
        req,
        res,
        constants.error.rest.convertirmdhtml + ' ' + constants.error.controlador
      );
    }
  },

  convertircsvjson: async function (req, res) {
    try {
      const parseResult = validator.convertircsvjson.safeParse(req.body);

      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.convertircsvjson(parseResult.data);

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(
        req,
        res,
        constants.error.rest.convertircsvjson + ' ' + constants.error.controlador
      );
    }
  },
};
