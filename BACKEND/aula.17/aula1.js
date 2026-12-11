const fs = require('node:fs'); // puxa o modulo que mexe com arquivos
const path = require("node:path"); // puxa o modulo que resolve caminhos de pastas

// pega a pasta atual e junta com o nome do arquivo que está sendo usado
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    try {
        // ve se o arquivo existe antes de tentar abrir
        if (!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return [];
        }
        
        // le o arquivo como texto normal
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        // se o arquivo tiver vazio, devolve uma lista vazia pra nao dar erro, ele age como uma "tesoura", que é o significado de trim
        if (!texto.trim()) {
            return [];
        }
        
        // transforma o texto do json em uma array de verdade pro js entender
        return JSON.parse(texto);
    } catch (erro) { 
      
        console.error("Erro critico ao carregar dados:", erro.message);  // se der algum problema no arquivo, ele avisa o erro e devolve lista vazia 
        return [];
    }
}

const dados = carregarDados();
console.log("Maquinas carregadas com sucesso:", dados.length);


module.exports = {  // ele deixa possivel os arquivos conversarem entre si
    carregarDados
};

// esse codigo abre o arquivo maquinas.json e transforma o texto dele em uma lista pro javascript conseguir mexer. se o arquivo nao existir, estiver vazio ou com algum erro, ele avisa no console e devolve uma lista vazia pra nao quebrar o programa, e no final libera a funcao pros outros arquivos usarem.