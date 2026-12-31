import controlador from './lib/07.fulldirectory/controller.js';

export default {
  /**
   * @swagger
   * /api/filemanager/folder/full:
   *   get:
   *     tags:
   *       - Folder Full
   *     summary: obtener directorio completo como json
   *     description: obtener directorio completo como json
   *     x-roles: ['root','admin']
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *       401:
   *         description: No autenticado
   */
  //@route('/api/filemanager/folder/full')
  //@method(['get'])
  //@roles(['root','admin'])
  fulldirectory: controlador.fulldirectory,
};
