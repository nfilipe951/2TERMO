const { carregarDados } = require("./aula1");// pega só a funcao carregarDados do arquivo aula1

function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");
    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    
    const emManutencao = maquinas.filter((m) => m.status === "manutencao"); // cria uma lista nova so com as maquinas que estao em manutencao
    console.log(`Maquinas em manutencao (${emManutencao.length}):`);
    
    
    emManutencao.forEach((m) => console.log(` - ID ${m.id}: ${m.nome}`)); // cria outra lista que mostra só o id das maquinas

  
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');  // cria outra lista so com as maquinas do setor de usinagem
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

const lista = carregarDados();
gerarRelatorioStatus(lista);