const express = require('express');
const roteador = express.Router();
const musicacontrollers = require('../controllers/musicacontrollers');
//Lembrando que a rota raiz tem a palavra clientes, definida no app.js
// Rota para obter todos os clientes
router.get('/', musicacontrollers.getAllMusica);
// Rota para obter um único cliente pelo ID
router.get('/:id', musicacontrollers.getmusicaById);
// Rota para criar um novo cliente
router.post('/', musicacontrollers.createMusica);
// Rota para atualizar um cliente existente
router.put('/:id', musicacontrollers.updateMusica);
// Rota para excluir um cliente
router.delete('/:id', musicacontrollers.deleteMusica);

módulo.exportações = roteador;