const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    console.log('Body:', req.body);      // POST form data
    console.log('Query:', req.query);    // GET form data
    console.log('Params:', req.params);
    next();
};

const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
};

module.exports = {
    logger,
    errorHandler
};