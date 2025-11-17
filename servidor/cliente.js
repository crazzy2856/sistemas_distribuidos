// cliente.js
const axios = require("axios");
const readline = require("readline-sync");

async function menu() {
  console.log("=== SISTEMA DE USUÁRIOS ===");
  console.log("1 - Cadastrar novo usuário");
  console.log("2 - Fazer login");
  const opcao = readline.question("Escolha uma opção: ");

  if (opcao === "1") {
    await cadastrar();
  } else if (opcao === "2") {
    await login();
  } else {
    console.log("Opção inválida!");
  }
}

async function cadastrar() {
  console.log("\n=== CADASTRO ===");
  const email = readline.question("Digite seu e-mail: ");
  const senha = readline.question("Digite sua senha: ", { hideEchoBack: true });

  try {
    const resposta = await axios.post("http://localhost:3000/cadastrar", { email, senha });
    console.log("\n" + resposta.data.mensagem + "\n");
  } catch (erro) {
    console.log("\n" + erro.response.data.mensagem + "\n");
  }
}

async function login() {
  console.log("\n=== LOGIN ===");
  const email = readline.question("Digite seu e-mail: ");
  const senha = readline.question("Digite sua senha: ", { hideEchoBack: true });

  try {
    const resposta = await axios.post("http://localhost:3000/login", { email, senha });
    console.log("\n" + resposta.data.mensagem + "\n");

    // 🖼️ Mensagem divertida após login
    console.log(`
⡯⡯⡯⣯⢯⢿⢽⠝⡰⡭⣫⡓⠝⠈⠑⠉⠈⠑⠙⠝⣸⢿⡽⣯⢿⣽⣻⡽⡨⡊
⡯⡯⣟⣽⢽⢯⢋⢔⢽⠉⢁⢠⡰⣬⡪⠬⢄⡡⡠⠄⠈⢿⡽⡯⣟⣾⣳⡯⢏⠯
⡯⡿⡽⣞⡯⡏⡢⡡⠁⠰⠘⠘⢼⡰⢔⠖⣆⠬⠐⠁⢂⠈⢻⣽⣻⣞⡷⡏⡰⢈
⡯⣟⡽⠓⠋⠁⣠⠄⠠⠑⠐⠑⠄⢀⠈⠉⡀⠈⠐⠐⠐⠄⠄⣁⠑⠑⠻⣳⢵⣳
⣈⣀⢤⢤⢶⡻⠃⠄⡢⠓⠁⠐⢀⠑⠍⢉⠃⠁⠐⠄⠂⠆⠄⠙⠽⡦⣄⠈⠙⠺
⠓⡩⠩⠩⠃⠄⠄⠄⢅⢰⠉⢰⡀⡰⣴⡢⠄⠢⣗⠁⡆⠄⠄⠄⠄⠈⠝⠩⠢⠄
⠄⠄⠁⠌⠂⡲⡄⠄⡪⣂⢉⢈⡰⣺⣺⢽⣀⠁⡀⡀⠄⠂⠄⡯⡛⠌⠄⠡⠨⠈
⣠⢤⣀⣀⡀⠄⠄⠄⢈⠪⡲⣵⠉⠈⠈⠍⠈⠁⣗⢆⠊⠄⢀⣀⣀⢤⣲⡒⡠⠄
⡯⣯⢯⣟⡾⡽⡶⣄⠄⢂⠩⡺⡥⡦⣕⣤⡢⠈⢎⠐⠄⡰⣯⢷⣻⢽⣝⡇⣴⡕
⡯⣗⣿⣺⢽⡪⡯⣻⡄⠐⠨⡘⠌⠉⠈⠈⠨⢑⢀⠊⢠⢿⢽⣝⠮⠋⠐⠘⠑⠁
⠯⢗⣗⡯⣷⢝⠮⠳⢉⠄⠑⢔⢄⠄⠄⠄⠄⢀⢌⠂⣈⠋⠓⢁⣁⣤⣶⣗⣷⢿
⣤⣄⣀⣀⣀⣀⣤⣴⢽⣏⠄⠘⢜⡘⠜⡌⢇⠕⠄⢠⡯⣟⣽⣻⣽⣟⣾⣽⡾⣿
⣿⢽⣯⢿⣻⣽⢷⣻⣽⣞⣦⣄⣀⣀⠁⡈⣀⡠⡴⡯⡯⣗⣯⡿⣾⣽⢾⣷⣻⣟
⡯⣿⢾⣟⣯⣿⣻⣯⡷⣟⣞⢾⣝⡾⡽⣮⡳⡯⣫⢯⢯⣻⣞⣿⣳⣟⡿⣞⣷⣻
⢝⣞⣯⣟⣷⢯⣷⢿⣽⣟⣾⣳⣗⡯⣟⡾⡽⣝⣗⡯⣗⢷⣻⣽⢷⣻⣟⣽⢞⢮

💔 Como dizia minha ex... terminamos! 😂
`);
  } catch (erro) {
    console.log("\n" + erro.response.data.mensagem + "\n");
  }
}

menu();
