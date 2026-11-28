
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001";

export async function buscarDados(rota) {
  const resposta = await fetch(`${API_URL}${rota}`);

  if (!resposta.ok) {
    throw new Error("Erro ao buscar dados");
  }

  return resposta.json();
}

export async function enviarDados(rota, metodo, dados) {
  const resposta = await fetch(`${API_URL}${rota}`, {
    method: metodo,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dados)
  });

  const resultado = await resposta.json();

  if (!resposta.ok) {
    throw new Error(resultado.mensagem || "Erro na requisição");
  }

  return resultado;
}
//a