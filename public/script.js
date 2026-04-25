const catalogo = [
    { id: 1, titulo: "Matrix", tipo: "filme", ano: 1999, generos: ["ação", "ficção"], nota: 9.5, assistido: true },
    { id: 2, titulo: "Stranger Things", tipo: "serie", ano: 2016, generos: ["ficção", "suspense"], nota: 8.8, assistido: false },
    { id: 3, titulo: "Titanic", tipo: "filme", ano: 1997, generos: ["drama"], nota: 8.0, assistido: true },
    { id: 4, titulo: "Breaking Bad", tipo: "serie", ano: 2008, generos: ["drama", "crime"], nota: 9.9, assistido: true },
    { id: 5, titulo: "The Office", tipo: "serie", ano: 2005, generos: ["comédia"], nota: 8.5, assistido: false },
    { id: 6, titulo: "Duna", tipo: "filme", ano: 2021, generos: ["ficção", "aventura"], nota: 8.3, assistido: false }
];

console.log("--- ESTRUTURA DO CATÁLOGO ---");
console.log(catalogo);

console.log("Título do 1º item:", catalogo[0].titulo);

const ultimoIndice = catalogo.length - 1;
console.log("Ano do último item:", catalogo[ultimoIndice].ano);

const terceiroItem = catalogo[2];
if (terceiroItem.generos.length >= 2) {
    console.log("Segundo gênero do 3º item:", terceiroItem.generos[1]);
} else {
    console.log(`O item "${terceiroItem.titulo}" possui apenas 1 gênero.`);
}

console.log("\n--- LISTAGEM DE TÍTULOS ---");
catalogo.forEach(item => {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

console.log("\n--- TÍTULOS EM CAIXA ALTA ---");
const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log(titulosEmCaixaAlta);

console.log("\n--- NÃO ASSISTIDOS ---");
const naoAssistidos = catalogo.filter(item => item.assistido === false);
console.log(`Existem ${naoAssistidos.length} itens não assistidos.`);

console.log("\n--- BUSCA NOTA >= 9 ---");
const itemNotaAlta = catalogo.find(item => item.nota >= 9);
if (itemNotaAlta) {
    console.log(`Título: ${itemNotaAlta.titulo} | Nota: ${itemNotaAlta.nota}`);
} else {
    console.log("Nenhum item com nota maior ou igual a 9 foi encontrado.");
}

console.log("\n--- MÉDIAS ---");
const somaNotas = catalogo.reduce((acumulador, item) => acumulador + item.nota, 0);
const mediaGeral = somaNotas / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido === true);
const somaNotasAssistidos = assistidos.reduce((acumulador, item) => acumulador + item.nota, 0);
const mediaAssistidos = somaNotasAssistidos / assistidos.length;

console.log(`Média Geral: ${mediaGeral.toFixed(2)}`);
console.log(`Média dos Assistidos: ${mediaAssistidos.toFixed(2)}`);

console.log("\n--- CHECAGENS ---");
const temAntigo = catalogo.some(item => item.ano < 2000); 
const todosTemGenero = catalogo.every(item => item.generos.length >= 1);

console.log(`Existe item antes do ano 2000? ${temAntigo}`);
console.log(`Todos os itens têm pelo menos 1 gênero? ${todosTemGenero}`);

const qtdFilmes = catalogo.filter(item => item.tipo === "filme").length;
const qtdSeries = catalogo.filter(item => item.tipo === "serie").length;

const rankingTop3 = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

const htmlRanking = rankingTop3.map((item, index) => {
    return `<li>${index + 1}º lugar: ${item.titulo} (Nota: ${item.nota})</li>`;
}).join('');

const outputDiv = document.getElementById("output");
outputDiv.innerHTML = `
    <h2>Resumo do Catálogo</h2>
    <ul>
        <li><strong>Total de itens:</strong> ${catalogo.length}</li>
        <li><strong>Filmes:</strong> ${qtdFilmes} | <strong>Séries:</strong> ${qtdSeries}</li>
        <li><strong>Não assistidos:</strong> ${naoAssistidos.length}</li>
        <li><strong>Média geral de notas:</strong> ${mediaGeral.toFixed(2)}</li>
    </ul>
    <h3>Top 3 - Melhores Notas</h3>
    <ul>
        ${htmlRanking}
    </ul>
`;