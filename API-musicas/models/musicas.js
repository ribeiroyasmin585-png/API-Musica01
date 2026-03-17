const sqlite3 = require('sqlite3').verbose();
const dbPath = './infra/database.db';
// Função para abrir conexão com o banco de dados
function openDbConnection() {
let db = new sqlite3.Database(dbPath,
sqlite3.OPEN_READWRITE, (err) => { if (err) {

console.error('Erro ao abrir o banco de dados:', err.message);
}
});
return db;
}
// Função para buscar todos os clientes
function getAllmusica(callback) {
const db = openDbConnection();
db.all("SELECT * FROM musica", [], (err, rows) => {
db.close();
callback(err, rows);
});
}
// Função para buscar um cliente por ID
function getmusicaById(id, callback) {
const db = openDbConnection();
db.get("SELECT * FROM musica WHERE id = ?", [id], (err, row) => {
db.close();
callback(err, row);
});
}
// Função para criar um novo cliente
function createmusica(musica, callback) {
const { nome_musica, autor, genero, datalanc } = musica;
const db = openDbConnection();
db.run("INSERT INTO musica (nome_musica, autor, genero, datalanc) VALUES (?, ?, ?, ?)", [nome_musica, autor, genero, datalanc], function (err) {
db.close();
callback(err, { id: this.lastID });
});
}
// Função para atualizar um cliente existente
function updatemusica(id, musica, callback) {
const { nome_musica, autor, genero, datalanc  } = musica;
const db = openDbConnection();
db.run("UPDATE musica SET nome_musica = ?, autor = ?, genero = ?, datalanc = ? WHERE id = ?", [nome_musica, autor, genero, datalanc, id], function (err) {
db.close();
callback(err, { changes: this.changes });
});
}

// Função para deletar um cliente
function deletemusica(id, callback) {
const db = openDbConnection();
db.run("DELETE FROM musica WHERE id = ?", [id], function (err) {
db.close();
callback(err, { changes: this.changes });
});
}
module.exports = {
getAllmusica,
getmusicaById,
createmusica,
updatemusica,
deletemusica
};
