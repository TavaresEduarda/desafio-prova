const express = require("express"); // Framework para criar servidor e rotas
const app = express(); // Cria a aplicação Express

// Middleware para interpretar JSON no corpo das requisições
app.use(express.json());

// Middleware para servir arquivos estáticos (HTML, CSS, JS)
app.use(express.static(__dirname));

// ---------- ROTAS ----------

// POST /usuarios → insere um novo usuário no banco
app.post("/cadastro", (req, res) => {
  console.log(req.body);
  res.json({ message: "Usuário adicionado com sucesso!" });
});

// Inicia o servidor na porta 3000
app.listen(3000, () =>
  console.log("Servidor rodando em http://localhost:3000")
);      
     
  