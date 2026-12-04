
const TOKEN_KEY = "educacao_token";
const USUARIO_KEY = "educacao_usuario";
const API_URL = import.meta.env.VITE_API_URL || "";

export function obterToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function obterUsuario() {
  const texto = localStorage.getItem(USUARIO_KEY);
  if (!texto) return null;
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}

function notificarMudancaSessao() {
  window.dispatchEvent(new Event("educacao:sessao-alterada"));
}

export function logout() {
  const haviaSessao = Boolean(obterToken() || localStorage.getItem(USUARIO_KEY));
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USUARIO_KEY);
  if (haviaSessao) notificarMudancaSessao();
}

export function obterExpiracaoToken() {
  const token = obterToken();
  if (!token) return null;

  try {
    // O frontend usa exp apenas para navegação; a API valida assinatura e expiração.
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return null;
    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
    if (!Number.isFinite(payload.exp)) return null;
    return payload.exp * 1000;
  } catch {
    return null;
  }
}

export function verificarAutenticacao() {
  const expiracao = obterExpiracaoToken();
  return expiracao !== null && expiracao > Date.now() && Boolean(obterUsuario());
}

async function requisitar(caminho, opcoes = {}) {
  let resposta;
  const cabecalhos = new Headers(opcoes.headers);
  const token = obterToken();

  if (token && caminho !== "/api/health") {
    cabecalhos.set("Authorization", `Bearer ${token}`);
  }

  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      ...opcoes,
      headers: cabecalhos,
    });
  } catch {
    throw new Error("Não foi possível conectar à API.");
  }

  let dados = null;
  const texto = await resposta.text();

  if (texto) {
    try {
      dados = JSON.parse(texto);
    } catch {
      throw new Error("A API respondeu em um formato inválido.");
    }
  }

  if (!resposta.ok) {
    if (resposta.status === 401) {
      logout();
      if (window.location.hash !== "#/login") {
        window.location.hash = "/login";
      }
    }

    throw new Error(
      dados?.error || dados?.message || dados?.mensagem || `Erro na API (${resposta.status}).`,
    );
  }

  return dados;
}

const json = (metodo, corpo) => ({
  method: metodo,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(corpo),
});

export const api = {
  login: async (email, senha) => {
    const dados = await requisitar("/api/auth/login", json("POST", { email, senha }));
    localStorage.setItem(TOKEN_KEY, dados.token);
    localStorage.setItem(USUARIO_KEY, JSON.stringify(dados.usuario));
    notificarMudancaSessao();
    return dados;
  },

  logout,
  obterToken,
  obterUsuario,
  obterExpiracaoToken,
  verificarAutenticacao,

  verificarSaude: () => requisitar("/api/health"),

  listarUsuarios: () => requisitar("/api/usuarios"),

  listarDoadores: () => requisitar("/api/doadores"),
  criarDoador: (doador) => requisitar("/api/doadores", json("POST", doador)),
  atualizarDoador: (id, doador) => requisitar(`/api/doadores/${id}`, json("PUT", doador)),
  excluirDoador: (id) => requisitar(`/api/doadores/${id}`, { method: "DELETE" }),
  ativarDoador: (id) => requisitar(`/api/doadores/${id}/ativar`, { method: "PATCH" }),

  listarCategorias: () => requisitar("/api/categorias"),
  criarCategoria: (categoria) => requisitar("/api/categorias", json("POST", categoria)),
  atualizarCategoria: (id, categoria) =>
    requisitar(`/api/categorias/${id}`, json("PUT", categoria)),
  inativarCategoria: (id) => requisitar(`/api/categorias/${id}/inativar`, { method: "PATCH" }),
  ativarCategoria: (id) => requisitar(`/api/categorias/${id}/ativar`, { method: "PATCH" }),

  listarItens: () => requisitar("/api/itens"),
  criarItem: (item) => requisitar("/api/itens", json("POST", item)),
  atualizarItem: (id, item) => requisitar(`/api/itens/${id}`, json("PUT", item)),
  inativarItem: (id) => requisitar(`/api/itens/${id}/inativar`, { method: "PATCH" }),
  ativarItem: (id) => requisitar(`/api/itens/${id}/ativar`, { method: "PATCH" }),

  listarDoacoes: () => requisitar("/api/doacoes"),
  criarDoacao: (doacao) => requisitar("/api/doacoes", json("POST", doacao)),
  obterDoacao: (id) => requisitar(`/api/doacoes/${id}`),
  atualizarDoacao: (id, doacao) => requisitar(`/api/doacoes/${id}`, json("PUT", doacao)),
};
