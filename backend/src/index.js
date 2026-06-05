const express = require('express');
const cors = require('cors');

const { init } = require('./db');
const productsRouter = require('./routes/products');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/products', productsRouter);

init();

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});

module.exports = app;