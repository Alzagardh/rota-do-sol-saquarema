const IMAGENS_POR_CATEGORIA = {
  praias: "./img/praias.jpg",
  pontos_turisticos: "./img/pontos.jpg",
  gastronomia: "./img/gastronomia.jpg",
  eventos: "./img/evento.jpg",
  roteiros: "./img/roteiros.jpg",
  hospedagem: "./img/hospedagem.jpg"
};

const ITENS_INICIAIS = [
  {
    id: 1,
    titulo: "Praias de Saquarema",
    categoria: "praias",
    descricao: "Faixas de areia, ondas e cenários costeiros para aproveitar a região.",
    imagem: "./img/praias.jpg"
  },
  {
    id: 2,
    titulo: "Mirante e Costa de Saquarema",
    categoria: "pontos_turisticos",
    descricao: "Paisagens marcantes, história local e vistas panorâmicas da região.",
    imagem: "./img/pontos.jpg"
  },
  {
    id: 3,
    titulo: "Sabores da Região",
    categoria: "gastronomia",
    descricao: "Opções gastronômicas locais com frutos do mar e pratos típicos.",
    imagem: "./img/gastronomia.jpg"
  },
  {
    id: 4,
    titulo: "Agenda e Cultura Local",
    categoria: "eventos",
    descricao: "Festivais, encontros esportivos e manifestações culturais ao longo do ano.",
    imagem: "./img/evento.jpg"
  },
  {
    id: 5,
    titulo: "Roteiro Sol e Lagoa",
    categoria: "roteiros",
    descricao: "Sugestões de percursos para explorar praias, mirantes e áreas de lazer.",
    imagem: "./img/roteiros.jpg"
  },
  {
    id: 6,
    titulo: "Pousadas e Estadia",
    categoria: "hospedagem",
    descricao: "Alternativas de hospedagem para aproveitar a estadia com conforto.",
    imagem: "./img/hospedagem.jpg"
  }
];

let todosOsItens = [];
let categoriaAtiva = "all";

function resolverImagem(item) {
  if (item.imagem && typeof item.imagem === "string" && item.imagem.trim() !== "") {
    const img = item.imagem.trim();
    if (img.startsWith("http") || img.startsWith("./") || img.startsWith("/")) {
      return img;
    }
    return `./img/${img}`;
  }
  return IMAGENS_POR_CATEGORIA[item.categoria] || "./img/praias.jpg";
}

function renderizarCartoes(itens) {
  const grid = document.getElementById("cards-grid");
  if (!grid) return;

  if (!itens.length) {
    grid.innerHTML = `<p>Nenhum item encontrado nesta categoria no momento.</p>`;
    return;
  }

  grid.innerHTML = itens
    .map((item) => {
      const titulo = item.titulo || item.nome || "Sem título";
      const categoria = item.categoria || "geral";
      const descricao = item.descricao || "";
      const imgSrc = resolverImagem(item);

      return `
        <article class="card" data-category="${categoria}">
          <img src="${imgSrc}" alt="${titulo}" onerror="this.onerror=null;this.src='./img/praias.jpg';" />
          <div class="card-content">
            <h3>${titulo}</h3>
            <p>${descricao}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function aplicarFiltro() {
  if (categoriaAtiva === "all") {
    renderizarCartoes(todosOsItens);
    return;
  }

  const filtrados = todosOsItens.filter((item) => item.categoria === categoriaAtiva);
  renderizarCartoes(filtrados);
}

function configurarFiltros() {
  const botoes = document.querySelectorAll(".filter-section .filter-btn");
  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoes.forEach((b) => b.classList.remove("active"));
      botao.classList.add("active");

      categoriaAtiva = botao.dataset.category || "all";
      aplicarFiltro();
    });
  });
}

async function iniciarAplicacao() {
  configurarFiltros();

  const dadosApi = typeof buscarItensRotaDoSol === "function"
    ? await buscarItensRotaDoSol("all")
    : null;

  todosOsItens = dadosApi && dadosApi.length ? dadosApi : ITENS_INICIAIS;
  aplicarFiltro();
}

document.addEventListener("DOMContentLoaded", iniciarAplicacao);