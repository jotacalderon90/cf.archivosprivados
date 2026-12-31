import controlador from './lib/08.funciones-extras/controller.js';

export default {
  /**
   * @swagger
   * /api/convertirmdhtml:
   *   post:
   *     tags:
   *       - Extras
   *     summary: convertir md a html
   *     description: convertir md a html
   *     x-roles: ['root','admin']
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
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
  //@route('/api/convertirmdhtml')
  //@method(['post'])
  //@roles(['root','admin'])
  convertirmdhtml: controlador.convertirmdhtml,

  /**
   * @swagger
   * /api/convertircsvjson:
   *   post:
   *     tags:
   *       - Extras
   *     summary: convertir csv a json
   *     description: convertir csv a json
   *     x-roles: ['root','admin']
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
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
  //@route('/api/convertircsvjson')
  //@method(['post'])
  //@roles(['root','admin'])
  convertircsvjson: controlador.convertircsvjson,
};
