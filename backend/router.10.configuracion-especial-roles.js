import controlador from './lib/10.configuracion-especial-roles/controller.js';

export default {
  /**
   * @swagger
   * /api/admin/roles/collection:
   *   get:
   *     tags:
   *       - Configuración especial
   *     summary: colección de roles
   *     description: colección de roles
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
  //@route('/api/admin/roles/collection')
  //@method(['get'])
  //@roles(['root','admin'])
  collection: controlador.collection,
};
