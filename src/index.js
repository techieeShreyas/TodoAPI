const express = require('express');
const { Port } = require('./config/server.config');
const router = require('./router/index');
const custom1 = require('./controller/custom.controller');
const app = express();

app.use(router);
app.use(custom1);

// app.listen(PORT, homePingController);
app.listen(Port, () => {
    console.log("Setting up port on ", Port);
});

// Hey hi this is for testing purpose.