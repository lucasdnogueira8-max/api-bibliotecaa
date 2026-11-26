CREATE DATABASE IF NOT EXISTS biblioteca
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE biblioteca;

CREATE TABLE IF NOT EXISTS livro (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    ano_publicacao INT NOT NULL,
    quantidade INT NOT NULL DEFAULT 1,
    data_cadastro DATE NOT NULL
);

INSERT INTO livro (titulo, autor, ano_publicacao, quantidade, data_cadastro)
VALUES
('Dom Casmurro', 'Machado de Assis', 1899, 2, '2026-11-26'),
('O Cortiço', 'Aluísio Azevedo', 1890, 1, '2026-11-26'),
('Vidas Secas', 'Graciliano Ramos', 1938, 3, '2026-11-26'),
('A Hora da Estrela', 'Clarice Lispector', 1977, 1, '2026-11-26'),
('Capitães da Areia', 'Jorge Amado', 1937, 4, '2026-11-26');
