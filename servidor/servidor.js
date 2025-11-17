// servidor.js
const express = require("express");
const app = express();
app.use(express.json());

// "Banco de dados" simples em memória
let usuarios = [];

// 🟢 Rota de cadastro
app.post("/cadastrar", (req, res) => {
  const { email, senha } = req.body;
  const existe = usuarios.find(u => u.email === email);

  if (existe) {
    return res
      .status(409)
      .json({ mensagem: "⚠️ Usuário já cadastrado! Faça login ou use outro e-mail." });
  }

  usuarios.push({ email, senha });
  res.status(201).json({ mensagem: `✅ Cadastro realizado com sucesso para ${email}!` });
});

// 🔵 Rota de login
app.post("/login", (req, res) => {
  const { email, senha } = req.body;
  const usuario = usuarios.find(u => u.email === email);

  if (!usuario) {
    return res.status(404).json({ mensagem: "❌ Usuário não encontrado!" });
  }

  if (usuario.senha !== senha) {
    return res.status(401).json({ mensagem: "❌ Senha incorreta! Tente novamente." });
  }

  res.status(200).json({ mensagem: `✅ Login realizado com sucesso! Bem-vindo, ${email}.` });
});

app.listen(3000, () => console.log("🚀 Servidor rodando na porta 3000..."));
