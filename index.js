//configuração inicial
const express = require('express');
const app = express();

//ler JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//rotas da API
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is working!' });
});