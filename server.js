require('dotenv').config();
const express = require('express');
const livroController = require('../controller/livroController');

const app = express();
const PORTA = Number(process.env.PORT || 3000);

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ mensagem: 'API do Acervo da Biblioteca funcionando' });
});
app.get('/livros', livroController.listar);
app.get('/livros/:id', livroController.buscarPorId);
app.post('/livros', livroController.cadastrar);

app.listen(PORTA, () => {
    console.log(`API Biblioteca rodando na porta ${PORTA}`);
});
