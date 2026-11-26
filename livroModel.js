const conexao = require('./conexao');

async function listarTodos() {
    const sql = `SELECT id, titulo, autor, ano_publicacao, quantidade, data_cadastro
                 FROM livro ORDER BY titulo`;
    const [livros] = await conexao.query(sql);
    return livros;
}

async function buscarPorId(id) {
    const sql = `SELECT id, titulo, autor, ano_publicacao, quantidade, data_cadastro
                 FROM livro WHERE id = ?`;
    const [livros] = await conexao.execute(sql, [id]);
    return livros[0] || null;
}

async function cadastrar(dados) {
    const sql = `INSERT INTO livro
                 (titulo, autor, ano_publicacao, quantidade, data_cadastro)
                 VALUES (?, ?, ?, ?, ?)`;
    const valores = [dados.titulo, dados.autor, dados.ano_publicacao,
                     dados.quantidade ?? 1, dados.data_cadastro];
    const [resultado] = await conexao.execute(sql, valores);
    return resultado.insertId;
}

module.exports = { listarTodos, buscarPorId, cadastrar };
