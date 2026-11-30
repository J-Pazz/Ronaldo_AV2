const API_URL = 'http://localhost:3001'

// Buscar alunos
export async function buscarAlunos() {
  const resposta = await fetch(`${API_URL}/alunos`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar alunos')
  }

  return await resposta.json()
}

// Cadastrar aluno
export async function cadastrarAluno(aluno) {
  const resposta = await fetch(`${API_URL}/alunos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(aluno),
  })

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar aluno')
  }

  return await resposta.json()
}

// Excluir aluno
export async function excluirAluno(id) {
  const resposta = await fetch(`${API_URL}/alunos/${id}`, {
    method: 'DELETE',
  })

  if (!resposta.ok) {
    throw new Error('Erro ao excluir aluno')
  }
}

