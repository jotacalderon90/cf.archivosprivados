import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

const logger = log(import.meta.filename);

export default {
  create: async function (req, res) {
    try {
      const parseResult = validator.create.safeParse(req.body);

      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.create({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(req, res, constants.error.rest.create + ' ' + constants.error.controlador);
    }
  },

  update: async function (req, res) {
    try {
      const parseResult = validator.update.safeParse(req.body);

      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.update({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(req, res, constants.error.rest.update + ' ' + constants.error.controlador);
    }
  },

  delete: async function (req, res) {
    try {
      const parseResult = validator.delete.safeParse(req.params);

      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.delete({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.APIError(req, res, constants.error.rest.delete + ' ' + constants.error.controlador);
    }
  },
};
