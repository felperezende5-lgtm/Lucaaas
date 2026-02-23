function validarInscricao() {
    const mensagem = document.getElementById("mensagem");
    mensagem.className = "";
    mensagem.textContent = "";

    // Pegar valores
    const nome       = document.getElementById("nome").value.trim();
    const idadeStr   = document.getElementById("idade").value;
    const nivel      = document.getElementById("nivel").value;
    const senha1     = document.getElementById("senha1").value;
    const senha2     = document.getElementById("senha2").value;
    const estudante  = document.getElementById("estudante").checked;

    let idade = Number(idadeStr);

    // Validações
    if (nome === "") {
        mostrarErro("O nome não pode estar vazio.");
        return;
    }

    if (idadeStr === "" || isNaN(idade)) {
        mostrarErro("Informe uma idade válida.");
        return;
    }

    if (idade < 0) {
        mostrarErro("A idade não pode ser negativa.");
        return;
    }

    if (senha1.length < 8) {
        mostrarErro("A senha deve ter pelo menos 8 caracteres.");
        return;
    }

    if (senha1 !== senha2) {
        mostrarErro("As senhas não conferem.");
        return;
    }

    // Tudo ok → calcular desconto
    let desconto = "";
    if (idade > 60 || estudante) {
        desconto = " → Você tem direito a DESCONTO!";
    }

    let texto = `Inscrição válida! Bem-vindo(a), ${nome}.`;
    if (nivel !== "") {
        texto += ` (Nível informado: ${nivel})`;
    }
    if (desconto) {
        texto += desconto;
    }

    mensagem.className = "sucesso";
    mensagem.textContent = texto;
}

function mostrarErro(texto) {
    const mensagem = document.getElementById("mensagem");
    mensagem.className = "erro";
    mensagem.textContent = "Erro: " + texto;
}