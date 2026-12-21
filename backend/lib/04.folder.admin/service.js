import fs from 'fs';

import log from 'cl.jotacalderon.cf.framework/lib/log.js';

import filemanager from '../filemanager.js';

import constants from './constants.js';

const logger = log(import.meta.filename);

export default {
  create: async function (input) {
    try {
      await fs.promises.mkdir(filemanager.get(input.id, input.host) + input.name);
      return true;
    } catch (error) {
      logger.error(error);
      throw new Error(
        error instanceof Error
          ? error.message
          : constants.error.rest.create + ' ' + constants.error.servicio
      );
    }
  },

  update: async function (input) {
    try {
      await fs.promises.rename(
        filemanager.get(input.id, input.host),
        filemanager.base(input.host) + input.name
      );

      return true;
    } catch (error) {
      logger.error(error);
      throw new Error(
        error instanceof Error
          ? error.message
          : constants.error.rest.update + ' ' + constants.error.servicio
      );
    }
  },

  delete: async function (input) {
    try {
      await fs.promises.rm(filemanager.get(input.id, input.host), {
        recursive: true,
        force: true,
      });

      return true;
    } catch (error) {
      logger.error(error);
      throw new Error(
        error instanceof Error
          ? error.message
          : constants.error.rest.delete + ' ' + constants.error.servicio
      );
    }
  },
};
