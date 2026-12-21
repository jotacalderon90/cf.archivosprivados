import fs from 'fs';
import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

const logger = log(import.meta.filename);

export default {
  total: async function (req, res) {
    try {
      const parseResult = validator.total.safeParse(req.params);

      if (!parseResult.success) {
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.total({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.total + ' ' + constants.error.controlador
      );
    }
  },

  collection: async function (req, res) {
    try {
      const parseResult = validator.collection.safeParse(req.params);

      if (!parseResult.success) {
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.collection({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.collection + ' ' + constants.error.controlador
      );
    }
  },

  download: async function (req, res) {
    try {
      const parseResult = validator.download.safeParse(req.params);

      if (!parseResult.success) {
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const { tempZipPath, folderName } = await service.download({
        ...parseResult.data,
        host: req.headers.host,
      });

      res.download(tempZipPath, `${folderName}.zip`, (err) => {
        fs.unlink(tempZipPath, (unlinkErr) => {
          if (unlinkErr) {
            logger.error('Error al eliminar archivo temporal zip:', unlinkErr);
          }
        });

        if (err && !res.headersSent) {
          logger.error('Error durante la descarga del archivo zip:', err);
        }
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.download + ' ' + constants.error.controlador
      );
    }
  },
};
