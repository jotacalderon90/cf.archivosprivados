import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import domain from '../domain.js';

import constants from './constants.js';
import validator from './validator.js';

const logger = log(import.meta.filename);

export default {
  index: async function (req, res) {
    try {
      res.render('filemanager/index/_', {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.index + ' ' + constants.error.controlador
      );
    }
  },

  configuration: async function (req, res) {
    try {
      res.render('filemanager/configuration/_', {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req)
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.configuration + ' ' + constants.error.controlador
      );
    }
  },

  renderHtml: async function (req, res) {
    try {
      const parseResult = validator.renderHtml.safeParse(req.params);

      if (!parseResult.success) {
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      res.render('filemanager/html_editor/_', {
        roles: req.user ? req.user.roles : [],
        __hostAccount: domain.getHostAccount(req),
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req),
        filepath: parseResult.data.filepath,
      });
    } catch (error) {
      logger.error(error);
      response.renderError(
        req,
        res,
        constants.error.rest.renderHtml + ' ' + constants.error.controlador
      );
    }
  },
};
