const API_BASE_URL = "http://127.0.0.1:8000";

async function buscarItensRotaDoSol(categoria = "all") {
  const url = new URL(`${API_BASE_URL}/api/points/`);
  if (categoria && categoria !== "all") {
    url.searchParams.set("categoria", categoria);
  }

  try {
    const resposta = await fetch(url.toString());
    if (!resposta.ok) return null;

    const dados = await resposta.json();
    if (Array.isArray(dados)) {
      return dados;
    }
    if (dados && Array.isArray(dados.items)) {
      return dados.items;
    }
  } catch (erro) {
    // Fallback para ITENS_INICIAIS no app.js caso a API esteja indisponível
  }

  return null;
}

async function criarItemRotaDoSol(item) {
  const resposta = await fetch(`${API_BASE_URL}/api/points/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!resposta.ok) {
    throw new Error(`Falha ao cadastrar item (${resposta.status})`);
  }
  return resposta.json();
}

async function excluirItemRotaDoSol(id) {
  const resposta = await fetch(`${API_BASE_URL}/api/points/${id}`, {
    method: "DELETE",
  });
  if (!resposta.ok) {
    throw new Error(`Falha ao excluir item (${resposta.status})`);
  }
  return resposta.json();
}