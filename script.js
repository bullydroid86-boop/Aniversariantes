fetch("colaboradores.json")
.then(res => res.json())
.then(dados => {

    const colaborador = dados[0];

    document.getElementById("foto").src = colaborador.foto;
    document.getElementById("nome").textContent = colaborador.nome;
    document.getElementById("setor").textContent = colaborador.setor;
    document.getElementById("data").textContent = "🎂 Aniversário: " + colaborador.data;

});