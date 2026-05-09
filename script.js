// PEGAR O FORMULÁRIO
const formulario = document.getElementById("formulario");

// EVENTO DE ENVIO
formulario.addEventListener("submit", function(event){

    // IMPEDIR RECARREGAMENTO
    event.preventDefault();

    // PEGAR VALORES
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // VALIDAR CAMPOS
    if(nome === "" || email === "" || mensagem === ""){
        alert("Preencha todos os campos!");
        return;
    }

    // VALIDAR EMAIL
    if(!email.includes("@")){
        alert("Digite um e-mail válido!");
        return;
    }

    // SUCESSO
    alert("Mensagem enviada com sucesso!");

    // LIMPAR CAMPOS
    formulario.reset();

});