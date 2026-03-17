const musica = require('../models/musica');
// Controlador para obter todos as musicas
exports.getAllMusica = (req, res) => {
    musica.getAllMusica((err, musica) => {
if (err) {
res.status(500).send(err);
} else {
res.json(musica);
}
});
};
// Controlador para obter um cliente pelo ID
exports.getmusicaById = (req, res) => {
musica.getmusicaById(req.params.id, (err, musica) => { if (err) {
res.status(500).send(err);
} else if (musica) {  
res.json(musica);
} else {
res.status(404).send({ message: 'Musica não encontrada' }); }
});
};
// Controlador para criar um novo cliente
exports.createMusica = (req, res) => {
musica.createMusica(req.body, (err, result) => {
if (err) {
res.status(500).send(err);
} else {
res.status(201).json(result);
}
});
};
// Controlador para atualizar um cliente existente
exports.updateMusica = (req, res) => {
musica.updatemusica(req.params.id, req.body, (err, result) => { if (err) {
res.status(500).send(err);
} else if (result.changes) {
res.status(200).json(result);
} else {
    res.status(404).send({ message: 'Musica não encontrada' }); }
});
};
// Controlador para deletar um cliente
exports.deleteMusica = (req, res) => {
musica.deleteMusica(req.params.id, (err, result) => {
if (err) {
res.status(500).send(err);
} else if (result.changes) {
res.status(200).json({ message: 'Musica deletada com sucesso'
});
} else {
res.status(404).send({ message: 'Musica não encontrada' });
}
});
};