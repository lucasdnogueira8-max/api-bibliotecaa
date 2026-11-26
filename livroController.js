const livroModel = require('../model/livroModel');

async function listar(req, res) {
    try {
        const livros = await livroModel.listarTodos();
        return res.status(200).json(livros);
    } catch (erro) {
        console.error('Erro ao listar livros:', erro);
        return res.status(500).json({ mensagem: 'Erro ao consultar o banco de dados' });
    }
}

async function buscarPorId(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ mensagem: 'O código deve ser um inteiro positivo' });
        }
        const livro = await livroModel.buscarPorId(id);
        if (!livro) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' });
        }
        return res.status(200).json(livro);
    } catch (erro) {
        console.error('Erro ao buscar livro:', erro);
        return res.status(500).json({ mensagem: 'Erro ao consultar o banco de dados' });
    }
}

async function cadastrar(req, res) {
    try {
        const { titulo, autor, ano_publicacao, quantidade, data_cadastro } = req.body || {};
        const campos = { titulo, autor, ano_publicacao, data_cadastro };
        const faltantes = Object.entries(campos)
            .filter(([, valor]) => valor === undefined || valor === null || valor === '')
            .map(([campo]) => campo);

        if (faltantes.length) {
            return res.status(400).json({
                mensagem: `Campo(s) obrigatório(s) não informado(s): ${faltantes.join(', ')}`
            });
        }
        if (typeof titulo !== 'string' || !titulo.trim() || titulo.length > 150) {
            return res.status(400).json({ mensagem: 'titulo deve ter entre 1 e 150 caracteres' });
        }
        if (typeof autor !== 'string' || !autor.trim() || autor.length > 100) {
            return res.status(400).json({ mensagem: 'autor deve ter entre 1 e 100 caracteres' });
        }
        if (!Number.isInteger(Number(ano_publicacao))) {
            return res.status(400).json({ mensagem: 'ano_publicacao deve ser um número inteiro' });
        }
        if (quantidade !== undefined &&
            (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 1)) {
            return res.status(400).json({ mensagem: 'quantidade deve ser inteiro maior ou igual a 1' });
        }
        if (typeof data_cadastro !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data_cadastro)) {
            return res.status(400).json({ mensagem: 'data_cadastro deve estar no formato AAAA-MM-DD' });
        }

        const id = await livroModel.cadastrar({
            titulo: titulo.trim(), autor: autor.trim(),
            ano_publicacao: Number(ano_publicacao),
            quantidade: quantidade === undefined ? 1 : Number(quantidade),
            data_cadastro
        });
        return res.status(201).json({ mensagem: 'Livro cadastrado com sucesso', id });
    } catch (erro) {
        console.error('Erro ao cadastrar livro:', erro);
        return res.status(500).json({ mensagem: 'Erro ao cadastrar livro no banco de dados' });
    }
}

module.exports = { listar, buscarPorId, cadastrar };
