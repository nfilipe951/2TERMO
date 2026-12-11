const busca = require('./aula1'); // ele usa as funçoes do outro arquivo

function buscarPorId(maquinas, id) {
   
    const encontrada = maquinas.find((m) => m.id === id); // usa o find para procurar uma coisa especifica pelo id, nesse caso, alguma maquina
    
  
    return encontrada ?? null;   // se nao achar nada, devolve vazia pra ficar mais organizado
}

const lista = busca.carregarDados();  

const busca1 = buscarPorId(lista, 2); // tenta buscar um id que já existe
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");


const busca2 = buscarPorId(lista, 99); // tenta buscar um id que nao existe
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada");

// puxa a lista de maquinas do primeiro arquivo e usa o find pra procurar uma maquina especifica pelo id. se ele achar, mostra o nome dela, se nao achar nada, devolve vazio e avisa que nao encontrou.