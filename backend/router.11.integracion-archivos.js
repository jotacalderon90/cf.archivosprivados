import controlador from './lib/11.integracion-archivos/controller.js';

export default {
  /**
   * @swagger
   * /api/integration/collection/{id}:
   *   get:
   *     tags:
   *       - Integración de Sistemas
   *     summary: Servicio para obtener colección de archivos privados desde otro sistema, ejm eciotec
   *     description: Servicio para colección de archivos privados desde otro sistema, ejm eciotec
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Ruta del directorio codificada en base64 (mínimo 2 niveles, ej. /carpeta/sub)
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/integration/collection/:id')
  //@method(['get'])
  collection: controlador.collection,

  /**
   * @swagger
   * /api/integration/exists/{id}:
   *   get:
   *     tags:
   *       - Integración de Sistemas
   *     summary: Servicio para verificar desde otro sistema si existe un archivo, ejm oauth2 de account
   *     description: Servicio para verificar desde otro sistema si existe un archivo, ejm oauth2 de account
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Ruta del archivo codificada en base64 (mínimo 2 niveles, ej. /carpeta/archivo.txt)
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/integration/exists/:id')
  //@method(['get'])
  exists: controlador.exists,

  /**
   * @swagger
   * /api/integration/download/{id}:
   *   get:
   *     tags:
   *       - Integración de Sistemas
   *     summary: Servicio para transferir archivo desde otro sistema, ejm eciotec
   *     description: Servicio para transferir archivo desde otro sistema, ejm eciotec
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Ruta del archivo codificada en base64 (mínimo 2 niveles, ej. /carpeta/archivo.txt)
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Archivo descargado correctamente
   *         content:
   *           application/octet-stream:
   *             schema:
   *               type: string
   *               format: binary
   */
  //@route('/api/integration/download/:id')
  //@method(['get'])
  download: controlador.download,

  /**
   * @swagger
   * /api/integration/get/{id}:
   *   get:
   *     tags:
   *       - Integración de Sistemas
   *     summary: Servicio para leer archivo privado desde otro sistema, ejm ecommerce
   *     description: Servicio para leer archivo privado desde otro sistema, ejm ecommerce
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Ruta del archivo codificada en base64 (mínimo 2 niveles, ej. /carpeta/archivo.txt)
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/integration/get/:id')
  //@method(['get'])
  get: controlador.get,

  /**
   * @swagger
   * /api/integration/put/{id}:
   *   put:
   *     tags:
   *       - Integración de Sistemas
   *     summary: Servicio para agregar contenido al final de un archivo desde otro sistema, ejm sites
   *     description: Servicio para agregar contenido al final de un archivo desde otro sistema, ejm sites
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Ruta del archivo codificada en base64 (mínimo 2 niveles, ej. /carpeta/archivo.txt)
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - content
   *             properties:
   *               content:
   *                 type: string
   *                 description: Contenido a agregar al final del archivo
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/integration/put/:id')
  //@method(['put'])
  put: controlador.put,

  /**
   * @swagger
   * /api/integration/upload/{id}:
   *   post:
   *     tags:
   *       - Integración de Sistemas
   *     summary: Servicio para subir un archivo desde otro sistema, ejm img de database
   *     description: Servicio para subir un archivo desde otro sistema, ejm img de database
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Ruta destino del archivo codificada en base64 (mínimo 2 niveles, ej. /carpeta/archivo.txt)
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - content
   *             properties:
   *               content:
   *                 type: string
   *                 description: Contenido del archivo codificado en base64
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/integration/upload/:id')
  //@method(['post'])
  upload: controlador.upload,
};
