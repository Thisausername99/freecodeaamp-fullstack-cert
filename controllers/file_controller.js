class FileController {
  constructor() {
    // bind handler to preserve this context when used as a callback
    this.analyzeFile = this.analyzeFile.bind(this);
  }

  // POST /api/fileanalyse
  // Requires multer middleware to populate req.file from field 'upfile'
  async analyzeFile(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }
      const { originalname, mimetype, size } = req.file;
      return res.json({ name: originalname, type: mimetype, size });
    } catch (err) {
      if (typeof next === 'function') return next(err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

module.exports = { FileController };