const API_URL = 'http://localhost:3001'

// =========================
// ALUNOS
// =========================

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

// =========================
// PROFESSORES
// =========================

// Buscar professores
export async function buscarProfessores() {
  const resposta = await fetch(`${API_URL}/professores`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar professores')
  }

  return await resposta.json()
}

// Cadastrar professor
export async function cadastrarProfessor(professor) {
  const resposta = await fetch(`${API_URL}/professores`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(professor),
  })

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar professor')
  }

  return await resposta.json()
}

// Excluir professor
export async function excluirProfessor(id) {
  const resposta = await fetch(`${API_URL}/professores/${id}`, {
    method: 'DELETE',
  })

  if (!resposta.ok) {
    throw new Error('Erro ao excluir professor')
  }
}

// =========================
// CURSOS
// =========================

// Buscar cursos
export async function buscarCursos() {
  const resposta = await fetch(`${API_URL}/cursos`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar cursos')
  }

  return await resposta.json()
}

// Cadastrar curso
export async function cadastrarCurso(curso) {
  const resposta = await fetch(`${API_URL}/cursos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(curso),
  })

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar curso')
  }

  return await resposta.json()
}

// Excluir curso
export async function excluirCurso(id) {
  const resposta = await fetch(`${API_URL}/cursos/${id}`, {
    method: 'DELETE',
  })

  if (!resposta.ok) {
    throw new Error('Erro ao excluir curso')
  }
}