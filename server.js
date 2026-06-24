const express = require("express");
const path = require("path");

const { Professor, Turma, Aluno, Pagamento } = require("./models/classes");

const app = express();
const porta = 3000; //PORTA DO SERVIDOR NODE.JS

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.post("/cadastrar-professor", (req, res) => {
    const { nome, email, formacao } = req.body;

    const professor = new Professor(nome, email, formacao);

    professor.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar professor:", erro);
            return res.send("Erro ao cadastrar professor.");
        }
res.redirect("/cadastro-professor.html?sucesso=true");
        
    });
});

app.post("/cadastrar-turma", (req, res) => {
    const { nome_curso, ano_letivo, matricula_professor } = req.body;

    const turma = new Turma(nome_curso, ano_letivo, matricula_professor);

    turma.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar turma:", erro);
            return res.send("Erro ao cadastrar turma.");
        }
res.redirect("/cadastrar-turma.html?sucesso=true");
        
    });
});

app.post("/cadastrar-aluno", (req, res) => {
    const { nome, data_nascimento, email, numero_turma } = req.body;

    const aluno = new Aluno(nome, data_nascimento, email, numero_turma);

    aluno.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar aluno:", erro);
            return res.send("Erro ao cadastrar aluno.");
        }
res.redirect("/cadastro-aluno.html?sucesso=true");
        
    });
});

app.post("/cadastrar-pagamento", (req, res) => {
    const { matricula_professor, horas_trabalhadas, valor_hora, data_pagamento, salario } = req.body;

    const pagamento = new Pagamento(matricula_professor, horas_trabalhadas, valor_hora, data_pagamento, salario);

    pagamento.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar pagamento:", erro);
            return res.send("Erro ao cadastrar pagamento.");
        }
res.redirect("/cadastro-pagamento.html?sucesso=true");
        
    });
});

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});