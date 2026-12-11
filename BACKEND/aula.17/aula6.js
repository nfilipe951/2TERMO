const fs = require('node:fs');
const path = require('node:path');

// pega a pasta atual e junta com o nome do arquivo que está sendo usado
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

function atualizarStatus(id, novoStatus) {
    const maquinas = carregarDados();

  
    const maquina = maquinas.find((m) => novoStatus.id === id);  // procura a maquina pelo id 

   
    if (!maquina) { // se nao achar a maquina, avisa e para a funcao aqui
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada`);
        return false;
    }

    const statusAnterior = maquina.status;
   
    maquina.status = novoStatus; 

    salvarMaquinas(maquinas); // grava a mudanca no arquivo
    console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);
    return true;
}

console.log("=== Teste exercicio 6: Atualizar Status ===");
atualizarStatus(2, "operacional");
atualizarStatus(999, "operacional");

// procura a maquina pelo id usando o find, troca so o status dela pelo status novo que foi passado e ja salva a lista alterada no arquivo 