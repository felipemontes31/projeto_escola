const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "escola"
});

class Professor {
    constructor(nome, email, formacao) {
        this.nome = nome;
        this.email = email;
        this.formacao = formacao;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO professores (nome, email, formacao)
            VALUES (?, ?, ?)
        `;

        conexao.query(sql, [this.nome, this.email, this.formacao], callback);
    }
}

class Aluno {
    constructor(nome, data_nascimento, email, numero_turma) {
        this.nome = nome;
        this.data_nascimento = data_nascimento;
        this.email = email;
        this.numero_turma = numero_turma;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO alunos (nome, data_nascimento, email, numero_turma)
            VALUES (?, ?, ?, ?)
        `;

        conexao.query(sql, [
            this.nome,
            this.data_nascimento,
            this.email,
            this.numero_turma
        ], callback);
    }
}

class Turma {
    constructor(nome_curso, ano_letivo, matricula_professor) {
        this.nome_curso = nome_curso;
        this.ano_letivo = ano_letivo;
        this.matricula_professor = matricula_professor;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO turmas (nome_curso, ano_letivo, matricula_professor)
            VALUES (?, ?, ?)
        `;

        conexao.query(sql, [
            this.nome_curso,
            this.ano_letivo,
            this.matricula_professor
        ], callback);
    }
}

class Pagamento {
    constructor(matricula_professor, horas_trabalhadas, valor_hora, data_pagamento, salario) {
        this.matricula_professor = matricula_professor;
        this.horas_trabalhadas = horas_trabalhadas;
        this.valor_hora = valor_hora;
        this.data_pagamento = data_pagamento;
        this.salario = this.horas_trabalhadas * this.valor_hora;
    }

    cadastrar(callback) {
        const sql = `
        INSERT INTO pagamentos (matricula_professor, horas_trabalhadas, valor_hora, data_pagamento, salario)
        VALUES (?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [
            this.matricula_professor,
            this.horas_trabalhadas,
            this.valor_hora,
            this.data_pagamento,
            this.salario
        ], callback);
    }
}

module.exports = {
    Professor,
    Aluno,
    Turma,
    Pagamento
};