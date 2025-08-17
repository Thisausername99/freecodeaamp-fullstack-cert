const express = require('express');
const multer = require('multer');
const Controller = require('../controllers/file_controller');

const upload = multer({ storage: multer.memoryStorage() });
const fileController = new Controller.FileController();

const router = express.Router();

const setupRoutes = (app) => {
  // POST /api/fileanalyse expects field name 'upfile'
  router.post('/fileanalyse', upload.single('upfile'), fileController.analyzeFile);
  app.use('/api', router);
};

module.exports = {
  setupRoutes,
};