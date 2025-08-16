const express = require('express');
const UrlShortenerController = require('../controllers/url-shortener-controller');
const db = require('../database/connection'); // Your SQLite connection
const UrlModel = require('../models/index'); // Adjust path as needed

const router = express.Router();
// Create the URL model instance with database connection
const urlModel = new UrlModel(db);
// Pass the model to the controller constructor
const urlShortenerController = new UrlShortenerController(urlModel);


function setRoutes(app) {


    router.get('/:url', urlShortenerController.getOriginalUrl.bind(urlShortenerController));
    router.post('/shorturl', urlShortenerController.createShortenUrl.bind(urlShortenerController));
    
    app.use('/api', router);
}

module.exports = setRoutes;