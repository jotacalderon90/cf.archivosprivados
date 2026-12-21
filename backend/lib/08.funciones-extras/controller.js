import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

const logger = log(import.meta.filename);

export default {
  
  convertitmdhtml: async function(req, res) {
    try{
      
      const parseResult = validator.convertitmdhtml.safeParse(req.body);
      
      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }
      
      const respuesta = await service.convertitmdhtml(parseResult.data);
      
      res.send({data: respuesta});
      
		}catch(error){
			logger.error(error);
			response.APIError(req, res, constants.error.rest.convertitmdhtml + ' ' + constants.error.controlador);
		}
  },
  
  convertitcsvjson: async function(req, res) {
    try{
      
      const parseResult = validator.convertitcsvjson.safeParse(req.body);
      
      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }
      
      const respuesta = await service.convertitcsvjson(parseResult.data);
      
      res.send({data: respuesta});
      
		}catch(error){
			logger.error(error);
			response.APIError(req, res, constants.error.rest.convertitcsvjson + ' ' + constants.error.controlador);
		}
  }
  
}