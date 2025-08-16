require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const setRoutes = require('./routes/index');
const middleware = require('./middleware/index');
const bodyParser = require('body-parser');
// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true })); // Add this line
app.use(middleware.logger); // Example middleware usage
app.use('/public', express.static(`${process.cwd()}/public`));
app.get('/', (req, res) => {
  res.sendFile(process.cwd() + '/views/index.html');
});

setRoutes(app);



app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});


