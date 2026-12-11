const fs = require('node:fs');
const path = require('node:path');


const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json'); // pega a pasta atual e junta com o nome do arquivo que tá sendo usado

function salvarMaquinas(maquinas) {
   
    const jsonTexto = JSON.stringify(maquinas, null, 2); // transforma a lista do js em texto json 

   
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8'); // escreve esse texto direto já no arquivo e apaga o que tava antes
    console.log("Base de dados atualizada no disco com sucesso.");
}

const dadosIniciais = [
    { id: 1, nome: "Torno CNC", setor: "Usinagem", status: "operacional" },
    { id: 2, nome: "Fresadora Ferramenteira", setor: "Usinagem", status: "manutencao" },
    { id: 2, nome: "Prensa 50T", setor: "Estamparia", status: "operacional" }
];

module.exports = {
    salvarMaquinas
};

// faz o contrario do primeiro arquivo, ele pega a lista do javascript, transforma em texto formatado pro json nao ficar tudo grudado numa linha só, e salva no arquivo substituindo o que tinha antes