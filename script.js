let projetos = [];

function mostrarProjeto() {

    let nome = document.getElementById("nomeProjeto").value;

    let status = document.getElementById("statusProjeto").value;

    let curso = document.getElementById("cursoProjeto").value;

    let professorResponsavel = document.getElementById("professorResponsavel").value;
    

    if (nome === "" || status === "" || curso === "" || professorResponsavel == "") {

        document.getElementById("resultado").innerText =
            "Preencha todos os campos.";

        document.getElementById("resultado").className =
            "mensagem-erro";


        return;
    }

    let projeto = {
        nome: nome,
        status: status,
        curso: curso,
        professorResponsavel: professorResponsavel
    };

    projetos.push(projeto);

    atualizarLista();

    document.getElementById("resultado").innerText =
        "Projeto cadastrado com sucesso. Projeto: ${nome} | Curso: ${curso} | Status: ${status}";

    document.getElementById("resultado").className =
        "mensagem-sucesso";

    limparProjeto();
}


function atualizarLista() {

    let lista = document.getElementById("listaProjetos");

    lista.innerHTML = "";

    for (let i = 0; i < projetos.length; i++) {

        let projeto = projetos[i];

        let card = document.createElement("div");

        card.className = "card-projeto";

        let classeStatus = "status-andamento";

        if (projeto.status.toLowerCase() === "finalizado") {

            classeStatus = "status-finalizado";
        }

        if (projeto.status.toLowerCase() === "pendente") {

            classeStatus = "status-pendente";
        }

        card.innerHTML = `
            <h3>${projeto.nome}</h3>

            <p>
                Curso: ${projeto.curso}
            </p>

            <p class="${classeStatus}">
                Status: ${projeto.status}
            </p>

            <button
                class="btn-remover"
                onclick="removerProjeto(${i})"
            >
                Remover
            </button>
        `;

        lista.appendChild(card);
    }

    atualizarContador();
}

function removerProjeto(indice) {

    projetos.splice(indice, 1);

    atualizarLista();
}

function atualizarContador() {

    document.getElementById("contadorProjetos").innerText =
        "Total de projetos: " + projetos.length;
}

function limparProjeto() {

    document.getElementById("nomeProjeto").value = "";

    document.getElementById("statusProjeto").value = "";

    document.getElementById("resultado").innerText = "";

    document.getElementById("imagemProjeto").style.display =
        "none";
}

function limparTodos() {
    // Esvazia o array de projetos
    projetos = []; 

    // Atualiza a lista no HTML (removendo todos os cards e zerando o contador)
    atualizarLista();

    // Opcional: Exibe uma mensagem informando que tudo foi apagado
    document.getElementById("resultado").innerText = "Todos os projetos foram removidos.";
    document.getElementById("resultado").className = "mensagem-sucesso";
}