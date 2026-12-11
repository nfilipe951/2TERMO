const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) return [];
    return JSON.parse(texto);
}

function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados();

    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);  // checa se ja existe alguma maquina usando o mesmo id

  
    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`);
    }

    maquinas.push(novaMaquina); // joga a maquina nova pro final da lista
    salvarMaquinas(maquinas); // salva a lista atualizada no arquivo
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
    return false;
}

adicionarMaquinaComValidacao({ id: 1, nome: "Torno", setor: "Usinagem", status: "operacional" });
adicionarMaquinaComValidacao({ id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional" });

// carrega a lista atual e usa o some pra conferir se o id da maquina nova ja nao ta cadastrado, depois adiciona ela na lista com o push e salva no arquivo.