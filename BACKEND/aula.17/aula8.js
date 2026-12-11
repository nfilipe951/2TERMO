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

function removerMaquina(id) {
    const maquinas = carregarDados();
    
  
    const indice = maquinas.findIndex((m) => m.id === id);  // acha a posicao da maquina na lista

  
    if (indice === -1) {  // se der -1 e porque nao achou nenhuma maquina com esse id
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`);  
        return false;
    }

    const [maquinaRemovida] = maquinas.splice(indice, 1);

    salvarMaquinas(maquinas); // salva a lista nova sem a maquina que foi apagada
    console.log(`[SUCESSO] Maquina '${maquinaRemovida.nome}' (ID: ${maquinaRemovida.id}) foi excluida`);
    return true;
}

console.log("Teste - Remover Maquina");
removerMaquina(5);   // apaga a maquina 5
removerMaquina(999); // tenta apagar um id que nao existe

// procura a posicao da maquina pelo id com o findIndex, usa o splice pra tirar ela da lista e pega os dados dela pra mostrar no aviso de sucesso, depois salva o arquivo atualizado sem aquele registro