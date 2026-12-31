import controlador from './lib/02.views/controller.js';

export default {
  /**
   * @swagger
   * /:
   *   get:
   *     tags:
   *       - Views
   *     summary: renderizar inicio
   *     description: renderizar inicio
   *     x-roles: ['root','admin','archivosprivados']
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   *       401:
   *         description: No autenticado
   */
  //@route('/')
  //@method(['get'])
  //@roles(['root','admin','archivosprivados'])
  index: controlador.index,

  /**
   * @swagger
   * /admin/configuration:
   *   get:
   *     tags:
   *       - Views
   *     summary: renderizar configuracion
   *     description: renderizar configuracion
   *     x-roles: ['root','admin']
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   *       401:
   *         description: No autenticado
   */
  //@route('/admin/configuration')
  //@method(['get'])
  //@roles(['root','admin'])
  configuration: controlador.configuration,

  /**
   * @swagger
   * /html/{filepath}:
   *   get:
   *     tags:
   *       - Vistas
   *     summary: obtener vista de edición de archivos HTML
   *     description: obtener vista de edición de archivos HTML
   *     x-roles: ['root', 'admin']
   *     parameters:
   *       - in: path
   *         name: filepath
   *         required: true
   *         description: Ruta del archivo HTML codificada en base64
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   *       401:
   *         description: No autenticado
   */
  //@route('/html/:filepath')
  //@method(['get'])
  //@roles(['root', 'admin'])
  renderHtml: controlador.renderHtml,
};
