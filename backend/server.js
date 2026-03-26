const express = require('express');
const cors = require('cors');
const app = express();
const clientesRouter = require('./routes/clientes');

app.use(cors());
app.use(express.json());
app.use('/clientes', clientesRouter);

app.listen(3001, () => console.log('Backend rodando em http://localhost:3001'));
