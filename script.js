
function btnEnviar() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem");

    fetch("/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, email })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        mensagem.textContent = data.message;
        // Limpar os campos do formulário
        document.getElementById("nome").value = "";
        document.getElementById("email").value = "";
    })
    .catch(error => {
        console.error("Erro ao adicionar usuário:", error);
    })}; 